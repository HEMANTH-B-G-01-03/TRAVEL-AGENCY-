#!/usr/bin/env bash
# Creates one git commit per file, grouped by area so history reads sensibly.
set -euo pipefail
cd "$(dirname "$0")/.."

[ -d .git ] || git init -q

commit_file() {
  local file="$1" scope="$2" kind="$3"
  git add -- "$file"
  git diff --cached --quiet || git commit -q -m "${kind}(${scope}): add ${file#*/}"
}

# config and docs first, then source files, tests last
for f in README.md .gitignore; do [ -f "$f" ] && { git add "$f"; git commit -q -m "docs: add $f" || true; }; done

for scope in backend frontend; do
  while IFS= read -r file; do
    case "$file" in
      */tests/*) kind=test ;;
      */package.json|*/.env.example|*/.gitignore|*/.eslintrc.json|*/vite.config.js|*/index.html) kind=chore ;;
      *README.md) kind=docs ;;
      *) kind=feat ;;
    esac
    commit_file "$file" "$scope" "$kind"
  done < <(find "$scope" -type f -not -path '*/node_modules/*' -not -path '*/dist/*' | sort)
done

git add scripts && git commit -q -m "chore: add commit helper script" || true
echo "Done: $(git rev-list --count HEAD) commits"
