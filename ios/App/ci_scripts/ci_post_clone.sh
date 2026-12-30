#!/bin/bash
set -euo pipefail

# Xcode Cloud post-clone: install JS deps, build the web bundle, and sync Capacitor
# so the iOS archive has node_modules, dist assets, and SPM symlinks available.

export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export HOMEBREW_NO_AUTO_UPDATE=1

if ! command -v node >/dev/null 2>&1; then
  brew install node
fi

cd "${CI_PRIMARY_REPOSITORY_PATH:-$(cd "$(dirname "$0")/../../.." && pwd)}"

npm ci
npm run build
npx cap sync ios
