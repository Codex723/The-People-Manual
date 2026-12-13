const fs = require('fs');
const s = fs.readFileSync('c:/Users/bidif/OneDrive/Desktop/the-people-manual/node_modules/esbuild/lib/main.js', 'utf8').split('\n');
console.log(s.slice(1805, 1825).join('\n'));
