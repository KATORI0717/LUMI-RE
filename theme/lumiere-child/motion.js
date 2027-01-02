// 動かす場所のリスト
const upItems = document.querySelectorAll( '.lp-worry__voice, .lp-worry__end, .lp-reason__text, .lp-menu__title, .lp-menu__intro, .lp-menu__item, .lp-trial__box, .lp-flow__head, .lp-flow__item, .lp-doctor__text, .lp-faq__title, .lp-faq__list, .lp-access__map, .lp-access__text, .lp-last__text' );
const photoItems = document.querySelectorAll( '.lp-worry__photo, .lp-reason__photo, .lp-doctor__photo' );
const writeItems = document.querySelectorAll( '.lp-worry__title, .lp-reason__title' );
const shineItems = document.querySelectorAll( '.lp-fv__cta, .lp-trial__cta, .lp-last__cta' );

// スマホは画面に入ったらすぐ、PCは少し入ってから動かす
const isPhone = window.matchMedia( '(max-width: 781px)' ).matches;
const startLine = isPhone ? '0px' : '0px 0px -8% 0px';

// 画面に入ったら、is-showを１回だけつける
const observer = new IntersectionObserver( function ( entries ) {
    entries.forEach( function ( entry ) {
        if ( entry.isIntersecting ){
            entry.target.classList.add( 'is-show' );
            observer.unobserve( entry.target );
        }
    } );
}, { rootMargin: startLine } );

// リストの場所に、動きのクラスをつけて見張る
function setMotion( items, className ) {
    items.forEach( function (item) {
        item.classList.add( className);
        observer.observe( item );
    } );
}
setMotion( upItems, 'js-up' );
setMotion( photoItems, 'js-photo' );
setMotion( writeItems, 'js-write' );
setMotion( shineItems, 'js-shine' );