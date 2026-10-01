#!/usr/bin/env bash

# Vercel Ignored Build Step for apps/game
# Exit 1 = Proceed with build
# Exit 0 = Skip / Cancel build

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
cd "$REPO_ROOT" || true

if [ -z "$VERCEL_GIT_PREVIOUS_SHA" ]; then
  echo "✅ No previous commit SHA found. Proceeding with build for apps/game..."
  exit 1
fi

echo "🔍 Checking git diff between $VERCEL_GIT_PREVIOUS_SHA and $VERCEL_GIT_COMMIT_SHA for apps/game..."
git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" "$VERCEL_GIT_COMMIT_SHA" -- apps/game packages pnpm-lock.yaml package.json
HAS_CHANGES=$?

if [ $HAS_CHANGES -eq 1 ]; then
  echo "✅ Changes detected in apps/game or shared dependencies. Building..."
  exit 1
else
  echo "🛑 No changes detected in apps/game. Skipping build."
  exit 0
fi
