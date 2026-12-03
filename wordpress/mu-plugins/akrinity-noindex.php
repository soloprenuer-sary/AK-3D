<?php
/**
 * Plugin Name: Akrinity backend noindex
 * Description: Keeps the backend (admin.akrinity.in) out of search engines. Every page, post, media page, note, feed and REST answer from this domain says "do not index, do not follow", there is no WordPress sitemap, and the RSS feeds are off. The storefront (akrinity.in) is a separate site and is not changed. Version 1.0.0.
 *
 * Put this file in wp-content/mu-plugins/. It has no settings and nothing secret. To undo, delete the file.
 *
 * What it does:
 *  1. Sends X-Robots-Tag: noindex, nofollow, noarchive, nosnippet on every answer from this PHP site
 *     (pages, posts, REST, login). Search engines read it and drop the URL.
 *  2. Adds the same rules to the page head (the robots meta tag).
 *  3. Turns off the WordPress sitemaps.
 *  4. Turns off the RSS and Atom feeds (answers 404) and removes their links from the page head.
 *
 * Not changed on purpose:
 *  - The REST API (wp-json) keeps working; the storefront uses it.
 *  - Files in wp-content/uploads are served by the web server, not by PHP, so this plugin does not
 *    reach them. Product pictures are handled separately before any rule is added for them.
 *  - robots.txt is not blocked yet. Search engines must still be able to visit the pages to see the
 *    noindex rule; blocking them first would keep old results in search.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const AKR_NOINDEX_HEADER = 'X-Robots-Tag: noindex, nofollow, noarchive, nosnippet';

add_action(
	'send_headers',
	function () {
		if ( ! headers_sent() ) {
			header( AKR_NOINDEX_HEADER );
		}
	},
	1
);

// The robots meta tag in the page head.
add_filter(
	'wp_robots',
	function ( $robots ) {
		return array_merge(
			(array) $robots,
			array(
				'noindex'   => true,
				'nofollow'  => true,
				'noarchive' => true,
				'nosnippet' => true,
			)
		);
	},
	1000
);

// No WordPress sitemap for this domain.
add_filter( 'wp_sitemaps_enabled', '__return_false' );

// No feeds: the feed links are removed from the page head and any feed address answers 404.
remove_action( 'wp_head', 'feed_links', 2 );
remove_action( 'wp_head', 'feed_links_extra', 3 );
add_action(
	'template_redirect',
	function () {
		if ( is_feed() ) {
			status_header( 404 );
			nocache_headers();
			header( AKR_NOINDEX_HEADER );
			exit;
		}
	},
	1
);
