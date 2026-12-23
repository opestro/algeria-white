#!/bin/sh
# Builds the web version and puts it on GitHub Pages (branch gh-pages).
#   https://opestro.github.io/algeria-white/       the focused version (src/move)
#   https://opestro.github.io/algeria-white/full/  the full app (src/app)
# Use "sh scripts/deploy-web.sh build" to build without publishing.
set -e
cd "$(dirname "$0")/.."
SITE=/algeria-white
OUT=dist/pages
rm -rf "$OUT"
NADHIF=move WEB_BASE=$SITE npx expo export -p web --output-dir "$OUT" --clear
WEB_BASE=$SITE/full npx expo export -p web --output-dir "$OUT/full" --clear

# GitHub Pages has no fallback for app routes such as /place/s3: 404.html remembers the address,
# opens the right version, and that version puts the address back before the app starts.
cat > "$OUT/404.html" <<'H'
<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><script>
var b = '/algeria-white/', p = location.pathname;
sessionStorage.setItem('route', p + location.search + location.hash);
location.replace(p.indexOf(b + 'full') === 0 ? b + 'full/' : b);
</script>
H
for f in "$OUT/index.html" "$OUT/full/index.html"; do
  perl -0pi -e 's|</title>|</title>\n    <meta name="robots" content="noindex" />\n    <script>var r = sessionStorage.getItem("route"); if (r) { sessionStorage.removeItem("route"); history.replaceState(null, "", r); }</script>|' "$f"
  grep -q 'getItem("route")' "$f"
done
touch "$OUT/.nojekyll"
[ "$1" = build ] && exit 0

URL=$(git remote get-url origin)
FROM=$(git rev-parse --short HEAD)
cd "$OUT"
git init -q -b gh-pages
git add -A
git commit -q -m "Web version built from $FROM

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
# gh-pages only holds built files, so each deploy replaces it
git push -q -f "$URL" gh-pages
rm -rf .git
echo "Sent. The site updates in about a minute."
