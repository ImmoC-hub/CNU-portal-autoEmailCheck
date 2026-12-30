#!/usr/bin/env bash
# 웹스토어 업로드용 zip을 만든다. 사용법: store/build.sh [스토어용 클라이언트 ID]
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -r extension-api/. "$tmp"
# 새 항목을 올릴 때 웹스토어는 key를 허용하지 않는다.
sed -i '/^  "key":/d' "$tmp/manifest.json"
if [ -n "${1:-}" ]; then sed -i "s/\"client_id\": \"[^\"]*\"/\"client_id\": \"$1\"/" "$tmp/manifest.json"; fi
rm -f store/upload.zip
out=$(cygpath -w "$PWD/store/upload.zip")
(cd "$tmp" && /c/Windows/System32/tar.exe -a -cf "$out" *)
/c/Windows/System32/tar.exe -tf "$out"
