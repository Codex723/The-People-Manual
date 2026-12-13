@echo off
cd /d "c:\Users\bidif\OneDrive\Desktop\the-people-manual"
set SRC=node_modules\@esbuild\win32-x64\esbuild.exe
set DST=esbuild-copy.exe
echo --- trying copy ---
copy "%SRC%" "%DST%"
if exist "%DST%" (
  echo COPIED_OK
  del "%DST%"
) else (
  echo COPY_FAILED
)
echo --- trying dir ---
dir "%SRC%"
