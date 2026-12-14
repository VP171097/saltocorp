# SaltoCorp WordPress theme (preview, not live)
Generated from the Astro site so WordPress looks identical to it.

- Build: `npm run build && python3 wordpress-theme/build-theme.py` creates `wordpress-theme/saltocorp/`.
- Install: zip the `saltocorp` folder, then WP Admin > Appearance > Themes > Add New > Upload Theme.
- On activation the theme creates all pages itself (same addresses as the site), sets Home as the front page and permalinks to `/%postname%/`. Pages pick their template by slug (`page-<slug>.php`).
- Page text lives in the theme templates (not yet in the WordPress editor). Making headings/paragraphs editable in the WP editor is a follow-up.
- Tested on WordPress 6.x with PHP 8.3 (SQLite test install).
