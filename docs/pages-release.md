# Cloudflare Pages release

Production follows main. Run npm install, npm test, npm run lint, npm run build and node scripts/check-export.mjs on Node 22.22.0. Use https://fieldsofmistria.blog as the build origin.

After a clean build, run node scripts/build.mjs --pack to refresh the Pages snapshot. Commit the updated snapshot with the corresponding source. Cloudflare Pages reuses it only when the input fingerprint and production origin match. Other builds use Next.js.

Verify the production domain separately from the preview. The multilingual release lists 46 canonical URLs and includes a Japanese birthday finder at /ja/wiki/fields-of-mistria-characters/.
