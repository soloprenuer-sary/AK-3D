<?php
/**
 * Plugin Name: Akrinity Easebuzz return to the storefront
 * Description: After a payment on Easebuzz the customer comes back to WordPress first (the Easebuzz plugin's callback). This sends every outcome (paid, failed, still pending) on to the website's order page, /order-confirmation, which shows the real status and a Pay again button when the payment did not go through. Without it the customer would land on a plain WordPress page. Works with the Easebuzz WooCommerce plugin (gateway payeasebuzz, redirect mode: Easecheckout (iframe) turned off) and akrinity-shop.php. Version 1.0.0.
 *
 * Install: copy this file to wp-content/mu-plugins/. In WooCommerce > Settings > Payments > Easebuzz, untick "Enable Easecheckout (iframe)".
 * Nothing else to set. The link carries the order key, which the callback must also send back (udf2), so an order number alone does not open anything.
 */

defined( 'ABSPATH' ) || exit;

/** True while the Easebuzz plugin is handling its return callback (wc-api=wc_easebuzz_gateway, posted by Easebuzz). */
function akr_ebz_is_callback(): bool {
	$api = isset( $_GET['wc-api'] ) ? strtolower( sanitize_text_field( wp_unslash( $_GET['wc-api'] ) ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	return 'wc_easebuzz_gateway' === $api && 'POST' === ( $_SERVER['REQUEST_METHOD'] ?? '' ) && ! empty( $_POST['udf1'] ); // phpcs:ignore WordPress.Security.NonceVerification
}

add_filter(
	'wp_redirect',
	function ( $location ) {
		if ( ! akr_ebz_is_callback() || ! function_exists( 'akr_frontend_url' ) || '' === akr_frontend_url() || ! function_exists( 'wc_get_order' ) ) {
			return $location;
		}
		$front = akr_frontend_url();
		if ( 0 === strpos( (string) $location, $front ) ) {
			return $location; // already on the storefront (the success path of akrinity-shop.php)
		}
		$order_id = absint( wp_unslash( $_POST['udf1'] ) ); // phpcs:ignore WordPress.Security.NonceVerification
		$key      = sanitize_text_field( wp_unslash( $_POST['udf2'] ?? '' ) ); // phpcs:ignore WordPress.Security.NonceVerification
		$order    = $order_id ? wc_get_order( $order_id ) : false;
		if ( ! $order instanceof WC_Order || '' === $key || ! hash_equals( (string) $order->get_order_key(), $key ) ) {
			return $location; // not a payment we can tie to an order: leave the plugin's own redirect
		}
		return $front . '/order-confirmation?order=' . (int) $order->get_id() . '&key=' . rawurlencode( $order->get_order_key() );
	},
	20
);

// The storefront host is an allowed redirect target for wp_safe_redirect (the plugin uses it on its failure paths).
add_filter(
	'allowed_redirect_hosts',
	function ( $hosts ) {
		$front = function_exists( 'akr_frontend_url' ) ? akr_frontend_url() : '';
		$host  = '' === $front ? '' : wp_parse_url( $front, PHP_URL_HOST );
		if ( $host ) {
			$hosts[] = $host;
		}
		return $hosts;
	}
);
