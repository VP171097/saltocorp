#!/usr/bin/env python3
"""Generate the SaltoCorp WordPress theme from the built Astro site (dist/).
Usage: npm run build && python3 wordpress-theme/build-theme.py
Output: wordpress-theme/saltocorp/ (a ready-to-zip theme)."""
import re, json, shutil, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
dist = root / 'dist'
out = pathlib.Path(__file__).resolve().parent / 'saltocorp'
if out.exists(): shutil.rmtree(out)
(out / 'assets').mkdir(parents=True)
shutil.copytree(dist / '_astro', out / 'assets' / '_astro')
for c in (out / 'assets' / '_astro').glob('*.css'):
    c.write_text(c.read_text().replace('url(/_astro/', 'url(./'))
shutil.copytree(dist / 'img', out / 'assets' / 'img')
shutil.copy(dist / 'favicon.svg', out / 'assets' / 'favicon.svg')

TD = '<?php echo esc_url( get_template_directory_uri() ); ?>/assets'
def assets(s):  # rewrite root-relative asset URLs
    s = re.sub(r'(["\'(])/_astro/', r'\1' + TD + '/_astro/', s)
    s = re.sub(r'(["\'(])/img/', r'\1' + TD + '/img/', s)
    s = s.replace('"/favicon.svg"', '"' + TD + '/favicon.svg"')
    return s
def home_links(s):  # internal links keep working through WP permalinks, but use home_url() for sub-folder installs
    return re.sub(r'href="/(?!/)', 'href="<?php echo esc_url( home_url( \'/\' ) ); ?>', s)

pages = {}
for f in dist.rglob('index.html'):
    slug = '/' + str(f.parent.relative_to(dist)).replace('.', '') .strip('/') + '/' if f.parent != dist else '/'
    pages[slug.replace('//', '/')] = f.read_text()
pages['/404/'] = (dist / '404.html').read_text()

def grab(h, pat):
    m = re.search(pat, h, re.S); return m.group(1) if m else ''
def scripts(h):
    """all script tags except GTM/theme-init inline and ld+json"""
    res = []
    for m in re.finditer(r'<script([^>]*)>(.*?)</script>', h, re.S):
        attrs, body = m.group(1), m.group(2)
        if 'ld+json' in attrs: continue
        if 'src=' not in attrs and ('gtmId' in body or 'dataset.theme' in body): continue
        res.append(m.group(0))
    return res

info = {}
allsc = {k: scripts(v) for k, v in pages.items()}
common = [s for s in allsc['/'] if all(s in lst for lst in allsc.values())]
home = pages['/']
nav = grab(home, r'(<header class="nav".*?</header>)')
footer_start = home.index('<footer class="foot">')
footer = home[footer_start:home.index('</body>')]
footer = re.sub(r'<script.*?</script>', '', footer, flags=re.S)

def tmpl_name(slug): return 'front-page.php' if slug == '/' else ('404.php' if slug == '/404/' else 'page-%s.php' % slug.strip('/').split('/')[-1])

for slug, h in pages.items():
    main = grab(h, r'(<main id="main">.*?</main>)')
    extra = [s for s in allsc[slug] if s not in common]
    ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)
    info[slug] = {'title': html_unescape if False else grab(h, r'<title>(.*?)</title>'), 'description': grab(h, r'<meta name="description" content="(.*?)"'),
                  'ld': [l for l in ld if '"BreadcrumbList"' in l or '"@graph"' in l][:1]}
    body = home_links(assets(main)) + '\n' + assets('\n'.join(extra))
    php = "<?php /* Generated from the SaltoCorp site. Template for: %s */ get_header(); ?>\n%s\n<?php get_footer();\n" % (slug, body)
    (out / tmpl_name(slug)).write_text(php)

(out / 'seo.json').write_text(json.dumps(info, indent=1))
(out / 'header.php').write_text('''<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<script>(function(){var gtmId="GTM-PGDN43FS";(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',gtmId);})();</script>
<script>document.documentElement.classList.add("js");try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}</script>
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1">
<meta name="theme-color" content="#05070d">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PGDN43FS" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<a class="skip" href="#main">Skip to content</a><div class="progress" aria-hidden="true"><span></span></div><div class="cursor-glow" aria-hidden="true"></div>
''' + home_links(assets(nav)) + '\n')
(out / 'footer.php').write_text(home_links(assets(footer)).replace('</footer>', '</footer>', 1) + '\n<?php wp_footer(); ?>\n</body>\n</html>\n')
(out / 'index.php').write_text("<?php get_header(); ?>\n<main id=\"main\" class=\"sec\"><div class=\"wrap\"><?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?><h1 class=\"h1\"><?php the_title(); ?></h1><div><?php the_content(); ?></div><?php endwhile; endif; ?></div></main>\n<?php get_footer();\n")
css = [p.name for p in (dist / '_astro').glob('Base.*.css')][0]
mods = [re.search(r'src="/_astro/([^"]+)"', s).group(1) for s in common if 'src=' in s]
(out / 'style.css').write_text("/*\nTheme Name: SaltoCorp\nDescription: SaltoCorp website theme (generated from the Astro site)\nVersion: 1.0\nAuthor: SaltoCorp\nText Domain: saltocorp\n*/\n")
(out / 'functions.php').write_text('''<?php
// SaltoCorp theme. Generated by wordpress-theme/build-theme.py
add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'gallery', 'caption', 'script', 'style' ) );
} );

add_action( 'wp_enqueue_scripts', function () {
	$u = get_template_directory_uri() . '/assets/_astro/';
	wp_enqueue_style( 'saltocorp-base', $u + '%s', array(), null );
''' .replace("$u + '%s'", "$u . '%s'") % css + ''.join("\twp_enqueue_script( 'saltocorp-m%d', $u . '%s', array(), null, true );\n" % (i, m) for i, m in enumerate(mods)) + '''} );

// Load the site scripts as ES modules.
add_filter( 'script_loader_tag', function ( $tag, $handle ) {
	return 0 === strpos( $handle, 'saltocorp-m' ) ? str_replace( '<script ', '<script type="module" ', $tag ) : $tag;
}, 10, 2 );

// Per-page SEO (kept from the original site).
function saltocorp_seo() {
	static $seo = null;
	if ( null === $seo ) { $seo = json_decode( file_get_contents( get_template_directory() . '/seo.json' ), true ); }
	$path = is_front_page() ? '/' : '/' . trim( wp_make_link_relative( get_permalink() ), '/' ) . '/';
	return $seo[ $path ] ?? null;
}
add_filter( 'pre_get_document_title', function ( $t ) { $s = saltocorp_seo(); return $s ? html_entity_decode( $s['title'] ) : $t; } );
add_action( 'wp_head', function () {
	$s = saltocorp_seo();
	if ( $s ) { echo '<meta name="description" content="' . esc_attr( html_entity_decode( $s['description'] ) ) . '">' . "\\n"; foreach ( $s['ld'] as $ld ) { echo '<script type="application/ld+json">' . $ld . '</script>' . "\\n"; } }
	echo '<link rel="icon" href="' . esc_url( get_template_directory_uri() . '/assets/favicon.svg' ) . '" type="image/svg+xml">' . "\\n";
}, 1 );
remove_action( 'wp_head', 'wp_generator' );

// On activation: create the site's pages (same addresses as the original site), set the
// front page and pretty permalinks. Existing pages with the same address are left alone.
add_action( 'after_switch_theme', function () {
	$seo   = json_decode( file_get_contents( get_template_directory() . '/seo.json' ), true );
	$paths = array_keys( $seo );
	sort( $paths );
	$ids  = array();
	$home = 0;
	foreach ( $paths as $p ) {
		if ( '/404/' === $p ) { continue; }
		$parts = array_values( array_filter( explode( '/', $p ) ) );
		if ( ! $parts ) { $home = saltocorp_page( 'home', 'Home', 0 ); $ids['/'] = $home; continue; }
		$slug   = end( $parts );
		$parent = count( $parts ) > 1 ? ( $ids[ '/' . implode( '/', array_slice( $parts, 0, -1 ) ) . '/' ] ?? 0 ) : 0;
		$ids[ $p ] = saltocorp_page( $slug, ucwords( str_replace( '-', ' ', $slug ) ), $parent );
	}
	if ( $home ) { update_option( 'show_on_front', 'page' ); update_option( 'page_on_front', $home ); }
	update_option( 'permalink_structure', '/%postname%/' );
	flush_rewrite_rules();
} );
function saltocorp_page( $slug, $title, $parent ) {
	$existing = get_posts( array( 'post_type' => 'page', 'name' => $slug, 'post_parent' => $parent, 'post_status' => 'any', 'numberposts' => 1 ) );
	if ( $existing ) { return $existing[0]->ID; }
	return wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_name' => $slug, 'post_parent' => $parent ) );
}
''')
print('pages', len(pages), 'common scripts', len(common), 'css', css)
