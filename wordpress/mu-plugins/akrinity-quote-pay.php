<?php
/**
 * Plugin Name: Akrinity quote payment on the storefront
 * Description: Lets the customer pay an approved custom quote from the website (Vercel). The storefront asks this plugin to start the Easebuzz payment for the quote's order; the plugin returns the address to send the customer to (the WooCommerce pay page, which hands over to Easebuzz). After paying, Easebuzz returns through the Easebuzz plugin (which marks the order paid, and with it the quote), and the customer goes on to the website's /quote/paid page. Works with akrinity-quotes.php, akrinity-requests.php and the Easebuzz WooCommerce plugin (gateway id payeasebuzz). Version 2.0.0.
 *
 * Route (shared key, called by the storefront server only):
 *   POST /akrinity/v1/quote/pay   {ref, exp, token}   ->  { ok, redirect, amount }
 *
 * Nothing to set. The Easebuzz key, salt and test or live mode come from WooCommerce > Settings > Payments > Easebuzz.
 */

defined( 'ABSPATH' ) || exit;

/** The storefront page that sends the customer on to pay a quote: the accept link with /quote/pay instead of /quote/accept. */
function akrq_pay_link( int $id ): string {
	$link = function_exists( 'akrq_quote_link' ) ? akrq_quote_link( $id ) : '';
	return '' === $link ? '' : str_replace( '/quote/accept?', '/quote/pay?', $link );
}

// The payment plugin sends the customer back with a safe redirect: allow the storefront's host.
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

/** Checks the signed link. Like akrq_check_quote, but a quote already approved can still be paid after its acceptance window. */
function akrq_check_paying( WP_REST_Request $req ) {
	$ref   = (string) $req->get_param( 'ref' );
	$exp   = (int) $req->get_param( 'exp' );
	$token = (string) $req->get_param( 'token' );
	$id    = (int) preg_replace( '/\D+/', '', $ref );
	$post  = $id ? get_post( $id ) : null;
	if ( ! $post || 'akr_request' !== $post->post_type || akr_request_reference( $id ) !== strtoupper( $ref ) ) {
		return new WP_REST_Response( array( 'code' => 'not_found' ), 404 );
	}
	$price = (string) get_post_meta( $id, 'akr_quote_price', true );
	if ( '' === $price || '' === $token || ! function_exists( 'akrq_quote_token' ) || ! hash_equals( akrq_quote_token( $id, $exp, $price ), $token ) || $exp !== (int) get_post_meta( $id, 'akr_quote_exp', true ) ) {
		return new WP_REST_Response( array( 'code' => 'bad_token' ), 403 );
	}
	if ( $exp < time() && ! in_array( akr_request_status( $id ), array( 'awaiting_payment', 'paid' ), true ) ) {
		return new WP_REST_Response( array( 'code' => 'expired' ), 410 );
	}
	return $id;
}

function akrq_pay_start( WP_REST_Request $req ) {
	$p = $req->get_json_params();
	foreach ( array( 'ref', 'exp', 'token' ) as $k ) {
		if ( isset( $p[ $k ] ) ) {
			$req->set_param( $k, $p[ $k ] );
		}
	}
	$id = akrq_check_paying( $req );
	if ( $id instanceof WP_REST_Response ) {
		return $id;
	}
	$status = akr_request_status( $id );
	if ( 'paid' === $status ) {
		return new WP_REST_Response( array( 'ok' => true, 'status' => 'paid' ), 200 );
	}
	$order = function_exists( 'akrqt_order' ) ? akrqt_order( $id ) : null;
	if ( 'awaiting_payment' !== $status || ! $order || ! $order->needs_payment() ) {
		return new WP_REST_Response( array( 'code' => 'not_payable', 'status' => $status ), 409 );
	}
	try {
		if ( function_exists( 'wc_load_cart' ) ) {
			wc_load_cart(); // the REST request has no shop session; the payment plugin may need one for its notices.
		}
		$gateways = WC()->payment_gateways()->payment_gateways();
		$gateway  = $gateways['payeasebuzz'] ?? null;
		if ( ! $gateway || 'yes' !== $gateway->enabled ) {
			return new WP_REST_Response( array( 'code' => 'no_gateway' ), 503 );
		}
		if ( 'payeasebuzz' !== $order->get_payment_method() ) {
			$order->set_payment_method( $gateway );
			$order->save();
		}
		$res = $gateway->process_payment( $order->get_id() );
		if ( 'success' !== ( $res['result'] ?? '' ) || empty( $res['redirect'] ) ) {
			error_log( 'akrinity quote pay: Easebuzz did not start a payment for order ' . $order->get_id() ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions
			return new WP_REST_Response( array( 'code' => 'gateway_failed' ), 502 );
		}
		$redirect = esc_url_raw( (string) $res['redirect'] );
		if ( 0 !== strpos( $redirect, 'https://' ) ) {
			return new WP_REST_Response( array( 'code' => 'gateway_failed' ), 502 );
		}
		akr_request_log( $id, 'Payment opened (Easebuzz).' );
		return new WP_REST_Response(
			array(
				'ok'       => true,
				'redirect' => $redirect,
				'amount'   => (float) $order->get_total(),
			),
			200
		);
	} catch ( Throwable $e ) {
		error_log( 'akrinity quote pay: ' . $e->getMessage() ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions
		return new WP_REST_Response( array( 'code' => 'gateway_failed' ), 502 );
	}
}

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'akrinity/v1',
			'/quote/pay',
			array(
				'methods'             => 'POST',
				'permission_callback' => function ( WP_REST_Request $req ) {
					return function_exists( 'akr_secret_ok' ) && akr_secret_ok( $req );
				},
				'callback'            => 'akrq_pay_start',
			)
		);
	}
);
