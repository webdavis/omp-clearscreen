#!/usr/bin/env bash

set -euo pipefail

last_tag="$(git describe --tags --abbrev=0 2>/dev/null || true)"
commits="$(git log --format=%B "${last_tag:+$last_tag..}HEAD")"

bump="patch"
if grep -qE '^([a-z]+(\([^)]*\))?!:|BREAKING[ -]CHANGE:)' <<<"$commits"; then
  bump="major"
elif grep -qE '^feat(\([^)]*\))?:' <<<"$commits"; then
  bump="minor"
fi

tag="$(npm version "$bump" --no-git-tag-version)"

signing_key="$RUNNER_TEMP/release-signing-key"
(umask 077 && printf '%s\n' "$RELEASE_SIGNING_KEY" >"$signing_key")
git config gpg.format ssh
git config user.signingkey "$signing_key"

git commit --gpg-sign --message "chore: release ${tag#v}" package.json
git tag --sign --message "$tag" "$tag"
git push --atomic "https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY" HEAD:main "$tag"

echo "tag=$tag" >>"$GITHUB_OUTPUT"
