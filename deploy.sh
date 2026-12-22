#!/bin/bash
# Publishes the site: checks that it builds, then sends it to GitHub (the live site updates in ~2 min).
# Usage:  ./deploy.sh "what changed"
set -e
cd "$(dirname "$0")"
echo "→ checking the site builds…"
npm run build >/dev/null
git add -A
if git diff --cached --quiet; then
  echo "→ nothing new to publish."
else
  git commit -m "${1:-update site}"
  git push
  echo "✓ sent. live in about 2 minutes: https://bethanyfinesse.github.io"
  echo "  (watch it at https://github.com/bethanyfinesse/bethanyfinesse.github.io/actions)"
fi
