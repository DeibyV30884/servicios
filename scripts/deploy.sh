#!/usr/bin/env bash
# Construye y publica dist/ en la rama gh-pages (GitHub Pages sirve esa rama).
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
REMOTE=$(git remote get-url origin)
cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git -c http.postBuffer=524288000 push -q -f "$REMOTE" gh-pages
cd ..
rm -rf dist/.git
echo "Publicado en la rama gh-pages"
