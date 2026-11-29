#!/usr/bin/env bash
# Reinstala los skills revisados el 2026-11-29, fijados a los commits que se revisaron.
# Copia solo SKILL.md, references y scripts necesarios. No corre instaladores de terceros.
set -euo pipefail

DEST="${HOME}/.claude/skills"
TMP="$(mktemp -d)"
trap 'rm -rf -- "${TMP:?}"' EXIT
mkdir -p "$DEST"

git clone -q https://github.com/coreyhaines31/marketingskills.git "$TMP/marketing"
git -C "$TMP/marketing" checkout -q 2bf95ed
for s in seo-audit cro copywriting; do
  mkdir -p "$DEST/$s"
  cp "$TMP/marketing/skills/$s/SKILL.md" "$DEST/$s/"
  cp -r "$TMP/marketing/skills/$s/references" "$DEST/$s/"
  cp "$TMP/marketing/LICENSE" "$DEST/$s/LICENSE.txt"
done

git clone -q https://github.com/anthropics/skills.git "$TMP/anthropic"
git -C "$TMP/anthropic" checkout -q e4bb5d9
cp -r "$TMP/anthropic/skills/webapp-testing" "$DEST/"

echo "Skills instalados en $DEST:"
ls "$DEST"
