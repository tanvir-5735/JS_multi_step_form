<?php
/**
 * Recommended way to include parent theme styles.
 * (Please see http://codex.wordpress.org/Child_Themes#How_to_Create_a_Child_Theme)
 *
 */  

add_action( 'wp_enqueue_scripts', 'astra_child_style' );
				function astra_child_style() {
					wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
					wp_enqueue_style( 'child-style', get_stylesheet_directory_uri() . '/style.css', array('parent-style') );
				}

/**
 * Your code goes below.
 */

// Enqueue CSS & JS
add_action( 'wp_enqueue_scripts', 'astra_child_multistep_assets' );
function astra_child_multistep_assets() {
    wp_enqueue_style(
        'multistep-form-css',
        get_stylesheet_directory_uri() . '/assets/css/multistep-form.css',
        array(),
        '1.0'
    );

    wp_enqueue_script(
        'multistep-form-js',
        get_stylesheet_directory_uri() . '/assets/js/multistep-form.js',
        array(),
        '1.0',
        true
    );
}

// Shortcode to show the form
add_shortcode( 'multi_step_form', 'render_multi_step_form' );
function render_multi_step_form() {
    ob_start();
    get_template_part( 'template-parts/multistep-form' );
    return ob_get_clean();
}

