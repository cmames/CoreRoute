#!/usr/bin/env bash
# Check peerDependencies of latest versions for all packages listed in package.json

set -euo pipefail

PACKAGE_JSON="${1:-package.json}"

if [[ ! -f "$PACKAGE_JSON" ]]; then
  echo "Error: file not found: $PACKAGE_JSON" >&2
  exit 1
fi

if ! command -v jq >/dev/null 2>&1; then
  echo "Error: jq is required (sudo apt install jq)" >&2
  exit 1
fi

# Print peerDependencies for each package in a given package.json section
# Args: $1 = section name (dependencies | devDependencies)
check_section() {
  local section="$1"
  local packages

  packages=$(jq -r ".$section // {} | keys[]" "$PACKAGE_JSON")

  echo "=== $section ==="
  if [[ -z "$packages" ]]; then
    echo "(none)"
    return
  fi

  while IFS= read -r pkg; do
    echo "--- $pkg ---"
    npm view "${pkg}@latest" peerDependencies 2>/dev/null || echo "(no peerDependencies or package not found)"
  done <<< "$packages"
}

check_section "dependencies"
echo
check_section "devDependencies"
