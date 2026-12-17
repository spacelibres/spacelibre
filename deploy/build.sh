#!/bin/bash
set -euo pipefail
cd /srv/spacelibre
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
git clone --quiet --depth 1 --single-branch -b main https://github.com/spacelibres/spacelibre.git "$stage"
cd "$stage"
sha=$(git rev-parse HEAD)
if [[ -f /srv/spacelibre/current/revision.txt ]] && grep -qx "$sha" /srv/spacelibre/current/revision.txt; then exit 0; fi
npm ci --include=dev --ignore-scripts --no-audit --no-fund
npm run build
test -s dist/index.html
echo "$sha" > dist/revision.txt
release=$(mktemp -d /srv/spacelibre/release.XXXXXXXX)
cp -r dist/. "$release/"
chmod 755 "$release"
cd /srv/spacelibre
ln -sfn "$release" next
mv -Tf next current
echo "Published $sha"
ls -dt release.???????? | tail -n +6 | while read -r old; do
    [[ "$PWD/$old" == "$release" ]] || rm -rf -- "$old"
done
