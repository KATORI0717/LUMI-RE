<?php
/**
 * LUMIÈRE Child の機能
 */

// 表のページに、子テーマの style.css を読み込む
function lumiere_enqueue_styles() {
	wp_enqueue_style(
		'lumiere-child-style',
		get_stylesheet_uri(),
		array(),
		filemtime( get_stylesheet_directory() . '/style.css' )
	);
}
add_action( 'wp_enqueue_scripts', 'lumiere_enqueue_styles' );

// 編集画面（ブロックエディター）にも、同じ style.css を読み込む
function lumiere_editor_styles() {
	add_editor_style( 'style.css' );
}
add_action( 'after_setup_theme', 'lumiere_editor_styles' );

// 動きのJavascriptを読み込む
function lumiere_enqueue_scripts() {
	wp_enqueue_script(
		'lumiere-child-motion',
		get_stylesheet_directory_uri() . '/motion.js',
		array(),
		filemtime( get_stylesheet_directory() .'/motion.js' ),
		array(
			'strategy' => 'defer',
		)
	);
}
add_action( 'wp_enqueue_scripts', 'lumiere_enqueue_scripts' );


// 検索結果に出る説明文
function lumiere_meta_description() {
	$text = '渋谷駅から徒歩5分の美容クリニック「LUMIÈRE」。毛穴・くすみ・ニキビ跡など、はじめての肌管理をご相談いただけます。※ポートフォリオ用に制作した架空のクリニックです。';
	echo '<meta name="description" content="' . esc_attr( $text ) . '">' . "\n";
}
add_action( 'wp_head', 'lumiere_meta_description' );