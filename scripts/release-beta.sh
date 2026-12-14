#!/bin/sh
set -eu

if [ "$(git branch --show-current)" != beta ]; then
  echo "Check out the beta branch before running this release." >&2
  exit 1
fi

remote=$(git remote get-url --push origin)
release_dir=$(mktemp -d "${TMPDIR:-/tmp}/idlespace2-beta.XXXXXX")
trap 'rm -rf "$release_dir"' EXIT
trap 'exit 1' HUP INT TERM

npm run build -- --output-path "$release_dir/build"
git clone --single-branch --branch gh-pages -- "$remote" "$release_dir/gh-pages"

cd "$release_dir/gh-pages"
rm -rf beta
mv "$release_dir/build" beta
git add -A -- beta
if git diff --cached --quiet -- beta; then
  echo "The beta build is already published."
  exit 0
fi
git commit -m "Publish beta build"
git push origin HEAD:refs/heads/gh-pages
