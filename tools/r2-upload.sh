#!/bin/zsh
# Upload press-kit videos to the Cloudflare R2 bucket "worksport-press-kit" (public URL in js/press.js, R2_BASE).
# Needs an R2 API token (Object Read & Write on that bucket) saved as ~/.config/worksport-r2.env:
#   R2_KEY=<Access Key ID>
#   R2_SECRET=<Secret Access Key>
# Usage: tools/r2-upload.sh                 -> uploads every assets/video/*.mp4|webm not yet in the bucket (or with a different size)
#        tools/r2-upload.sh video/foo.mp4   -> uploads just that file (path relative to assets/)
set -a; . ~/.config/worksport-r2.env || exit 1; set +a
cd "$(dirname "$0")/../assets" || exit 1
EP="https://8d083d302e0ee06478e0775761653fcf.r2.cloudflarestorage.com/worksport-press-kit"
PUB="https://pub-4ce5759b6ed2427ba7e0e25bda7b38df.r2.dev"
files=("$@"); [ ${#files} = 0 ] && files=(video/*.mp4 video/*.webm)
fail=0
for f in "${files[@]}"; do
  case "$f" in *.webm) ct=video/webm;; *) ct=video/mp4;; esac
  size=$(stat -f %z "$f")
  remote=$(curl -sI "$PUB/$f" | tr -d '\r' | awk 'tolower($1)=="content-length:"{print $2}')
  if [ "$remote" = "$size" ]; then echo "skip $f (already there)"; continue; fi
  ok=0
  for i in 1 2 3 4; do
    code=$(curl -sS --http1.1 -o /dev/null -w "%{http_code}" --aws-sigv4 "aws:amz:auto:s3" --user "$R2_KEY:$R2_SECRET" -H "Content-Type: $ct" -T "$f" "$EP/$f" 2>/dev/null)
    if [ "$code" = 200 ]; then
      remote=$(curl -sI "$PUB/$f" | tr -d '\r' | awk 'tolower($1)=="content-length:"{print $2}')
      [ "$remote" = "$size" ] && { ok=1; break; }
    fi
    sleep 3
  done
  if [ $ok = 1 ]; then echo "ok   $f ($size bytes)"; else echo "FAIL $f (last HTTP $code)"; fail=1; fi
done
exit $fail
