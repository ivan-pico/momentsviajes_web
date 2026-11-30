#!/usr/bin/env bash
# Cambia el dominio absoluto en todos los ficheros del sitio y en CNAME.
# Uso: ./scripts/set-domain.sh nuevodominio.com
set -euo pipefail

NEW="${1:-}"
if [[ -z "$NEW" ]]; then
  echo "Uso: $0 nuevodominio.com" >&2
  exit 1
fi
NEW="${NEW#http://}"; NEW="${NEW#https://}"; NEW="${NEW%/}"
if [[ ! "$NEW" =~ ^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]]; then
  echo "Dominio no válido: $NEW" >&2
  exit 1
fi

cd "$(dirname "$0")/.."
# El dominio actual se lee de CNAME, así que el script se puede ejecutar varias veces.
OLD="$(tr -d '[:space:]' < CNAME)"

# Sustituye en HTML, XML, TXT, webmanifest y CNAME (sin tocar .git, scripts ni README)
mapfile -t FILES < <(grep -rIl --exclude-dir=.git --exclude-dir=scripts --exclude-dir=fonts --exclude=README.md -F "$OLD" . || true)
if [[ ${#FILES[@]} -eq 0 ]]; then
  echo "No se encontró '$OLD' en ningún fichero. ¿Ya estaba cambiado?" >&2
else
  for f in "${FILES[@]}"; do sed -i "s|$OLD|$NEW|g" "$f"; done
  echo "Dominio sustituido en ${#FILES[@]} ficheros."
fi
printf '%s\n' "$NEW" > CNAME
echo "CNAME actualizado a: $NEW"
