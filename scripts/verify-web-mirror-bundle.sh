#!/usr/bin/env bash
set -euo pipefail

MODE="${1:-github}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
DIST_DIR="$REPO_ROOT/dist"
TARGET_DIR="$DIST_DIR/web-mirror-$MODE"
ARCHIVE_PATH="$DIST_DIR/web-mirror-$MODE.tar.gz"

if [[ ! -d "$TARGET_DIR" ]]; then
  echo "Missing mirror directory: $TARGET_DIR" >&2
  exit 1
fi

if [[ ! -f "$ARCHIVE_PATH" ]]; then
  echo "Missing mirror archive: $ARCHIVE_PATH" >&2
  exit 1
fi

required_routes=(
  "index.html"
  "command-center/index.html"
  "dashboard/index.html"
  "proof/index.html"
  "documents/index.html"
  "security/index.html"
  "diagnostics/index.html"
  "analytics/index.html"
  "services/index.html"
  "awards/index.html"
  "documents/reviewer-fast-path/index.html"
  "documents/audit-packet/index.html"
  "documents/live-proof-v3/index.html"
  "documents/trust-package/index.html"
  "documents/pilot-program/index.html"
  "documents/service-catalog/index.html"
)

for route in "${required_routes[@]}"; do
  if [[ ! -f "$TARGET_DIR/$route" ]]; then
    echo "Missing exported route: $TARGET_DIR/$route" >&2
    exit 1
  fi
done

retired_routes=(
  "viewer"
  "wallet"
  "documents/browser-wallet-runtime"
  "documents/token-architecture"
  "documents/pdao-token-surface"
)
for route in "${retired_routes[@]}"; do
  if [[ -e "$TARGET_DIR/$route" ]]; then
    echo "Retired static route is still published: $TARGET_DIR/$route" >&2
    exit 1
  fi
done

crawler_files=(
  "$TARGET_DIR/boot.txt"
  "$TARGET_DIR/boot.json"
  "$TARGET_DIR/llms.txt"
  "$TARGET_DIR/llms-full.txt"
  "$TARGET_DIR/llms.json"
  "$TARGET_DIR/ai.json"
  "$TARGET_DIR/sitemap.xml"
)
for file in "${crawler_files[@]}"; do
  [[ -s "$file" ]] || { echo "Missing crawler file: $file" >&2; exit 1; }
  if grep -Eiq 'PDAO_SOL|PrivateDAO Governance Token|PDAO Token Surface|actual live governance mint|token-architecture|pdao-token-surface|browser-wallet-runtime' "$file"; then
    echo "Retired PDAO token or wallet claim remains in crawler surface: $file" >&2
    exit 1
  fi
done

if [[ -f "$TARGET_DIR/robots.txt" ]] && grep -Eiq '^Disallow:[[:space:]]*/(documents|viewer)/' "$TARGET_DIR/robots.txt"; then
  echo "Robots rules prevent crawlers from seeing retired document responses." >&2
  exit 1
fi

if grep -R -I -Eiq 'PDAO_SOL|PrivateDAO Governance Token|PDAO Token Surface|actual live governance mint|token-architecture|pdao-token-surface|browser-wallet-runtime' "$TARGET_DIR"; then
  echo "Retired PDAO token or wallet content remains anywhere in the static mirror." >&2
  exit 1
fi

if ! tar -tzf "$ARCHIVE_PATH" >/dev/null; then
  echo "Mirror archive is not readable: $ARCHIVE_PATH" >&2
  exit 1
fi

echo "Verified mirror bundle:"
echo "  Mode:      $MODE"
echo "  Directory: $TARGET_DIR"
echo "  Archive:   $ARCHIVE_PATH"
