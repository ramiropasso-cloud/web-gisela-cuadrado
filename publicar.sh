#!/bin/sh
# Compila el sitio y lo publica en la rama gh-pages (GitHub Pages).
set -e
npm run build
remoto=$(git remote get-url origin)
nombre=$(git config user.name)
correo=$(git config user.email)
tmp=$(mktemp -d)
cp -r dist/. "$tmp"
cd "$tmp"
git init -q -b gh-pages
git config user.name "$nombre"
git config user.email "$correo"
git add -A
git commit -qm "Publicar sitio"
git push -qf "$remoto" gh-pages
rm -rf "$tmp"
echo "Publicado."
