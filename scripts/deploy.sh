#!/usr/bin/env bash
# ── Lumo Deploy ──────────────────────────────────────────────────────────
# Usage: scripts/deploy.sh [patch|minor|major]
# Builds, version-bumps, tags, and pushes.

set -euo pipefail
cd "$(dirname "$0")/.."

BUMP="${1:-patch}"
VERSION_FILE="lumo/constants/models.py"

# Get current version
CURRENT=$(grep -oP 'VERSION\s*=\s*"\K[^"]+' "$VERSION_FILE")
echo "Current version: $CURRENT"

# Bump
IFS='.' read -r MAJOR MINOR PATCH <<< "$CURRENT"
case "$BUMP" in
  major) MAJOR=$((MAJOR+1)); MINOR=0; PATCH=0 ;;
  minor) MINOR=$((MINOR+1)); PATCH=0 ;;
  patch) PATCH=$((PATCH+1)) ;;
  *) echo "Usage: $0 [patch|minor|major]"; exit 1 ;;
esac
NEW="$MAJOR.$MINOR.$PATCH"
echo "New version: $NEW"

# Update version file
sed -i "s/VERSION = \"$CURRENT\"/VERSION = \"$NEW\"/" "$VERSION_FILE"

# Commit, tag, push
git add "$VERSION_FILE"
git commit -m "bump version $CURRENT → $NEW"
git tag "v$NEW"
git push origin main "v$NEW"

echo "✅ Released v$NEW"
