const https = require('https');
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');
const { spawn } = require('child_process');

// esbuild ships its platform binary as an optional @esbuild/* package. On
// OneDrive-synced folders the binary can land as an unreadable online-only
// placeholder, which makes esbuild crash with "spawn UNKNOWN". This script
// repairs it from the npm registry when it is missing or unreadable.
const pkg = '@esbuild/win32-x64';
const version = '0.25.12';
const url = `https://registry.npmjs.org/${pkg}/-/${pkg.replace('@esbuild/', '')}-${version}.tgz`;
const target = path.join('node_modules', pkg, 'esbuild.exe');

function isBinaryValid() {
  try {
    const head = fs.readFileSync(target, { length: 2 });
    if (head[0] !== 0x4d || head[1] !== 0x5a) return false; // 'MZ'
  } catch {
    return false;
  }
  return new Promise((resolve) => {
    const p = spawn(target, ['--version'], { stdio: 'ignore' });
    p.on('error', () => resolve(false));
    p.on('close', (code) => resolve(code === 0));
    setTimeout(() => { try { p.kill(); } catch {}; resolve(true); }, 3000);
  });
}

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if ((res.statusCode === 301 || res.statusCode === 302) && res.headers.location) {
        return fetch(res.headers.location).then(resolve, reject);
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

function extractFileFromTarGzip(buffer, subpath) {
  buffer = zlib.unzipSync(buffer);
  const str = (i, n) => String.fromCharCode(...buffer.subarray(i, i + n)).replace(/\0.*$/, '');
  let offset = 0;
  const full = `package/${subpath}`;
  while (offset < buffer.length) {
    const name = str(offset, 100);
    const size = parseInt(str(offset + 124, 12), 8);
    offset += 512;
    if (!isNaN(size) && name === full) return buffer.subarray(offset, offset + size);
    offset += Math.ceil(size / 512) * 512;
  }
  throw new Error(`Could not find ${full} in archive`);
}

(async () => {
  if (await isBinaryValid()) {
    console.log('[esbuild] binary already valid, skipping repair');
    return;
  }
  console.log('[esbuild] repairing binary:', url);
  const buffer = await fetch(url);
  const exe = extractFileFromTarGzip(buffer, 'esbuild.exe');
  if (fs.existsSync(target)) fs.unlinkSync(target);
  fs.writeFileSync(target, exe);
  fs.chmodSync(target, 0o755);
  const st = fs.statSync(target);
  console.log('[esbuild] wrote', target, st.size, 'bytes');
  if (!(await isBinaryValid())) throw new Error('[esbuild] repaired binary failed validation');
  console.log('[esbuild] binary repaired and validated');
})().catch(e => { console.error(e.message); process.exit(1); });
