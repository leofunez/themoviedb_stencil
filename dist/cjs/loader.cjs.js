'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-bcb38ba1.js');
const appGlobals = require('./app-globals-3a1e7e63.js');

/*
 Stencil Client Patch Esm v2.14.2 | MIT Licensed | https://stenciljs.com
 */
const patchEsm = () => {
    // NOTE!! This fn cannot use async/await!
    // @ts-ignore
    if (index.BUILD.cssVarShim && !(index.CSS && index.CSS.supports && index.CSS.supports('color', 'var(--c)'))) {
        // @ts-ignore
        return Promise.resolve().then(function () { return require(/* webpackChunkName: "polyfills-css-shim" */ './css-shim-aaf4fec9.js'); }).then(() => {
            if ((index.plt.$cssShim$ = index.win.__cssshim)) {
                return index.plt.$cssShim$.i();
            }
            else {
                // for better minification
                return 0;
            }
        });
    }
    return index.promiseResolve();
};

const defineCustomElements = (win, options) => {
  if (typeof window === 'undefined') return Promise.resolve();
  return patchEsm().then(() => {
  appGlobals.globalScripts();
  return index.bootstrapLazy([["wc-posts-grid.cjs",[[1,"wc-posts-grid",{"postsString":[1,"posts-string"],"type":[1],"size":[1],"refreshPosts":[4,"refresh-posts"],"posts":[32]},[[16,"togglePostCardClick","likePostHandler"]]]]],["wc-top-detail.cjs",[[1,"wc-top-detail",{"postId":[2,"post-id"],"backdrop":[1],"headline":[1],"tagline":[1],"overview":[1],"date":[1],"categories":[1],"average":[2],"type":[1],"videoSource":[1,"video-source"],"backdropBaseUrl":[32],"releaseDate":[32],"isFavorite":[32],"openVideoOverlay":[32]},[[16,"toggleLikeClick","likePostHandler"]]]]],["wc-slider.cjs",[[1,"wc-slider",{"postsString":[1,"posts-string"],"posts":[32],"backdropBaseUrl":[32],"leftPosition":[32],"innerWidth":[32],"currentIndex":[32]}]]],["wc-header.cjs",[[1,"wc-header",{"menuItems":[32]}]]],["wc-block-title.cjs",[[1,"wc-block-title",{"text":[1],"ctaText":[1,"cta-text"],"ctaLink":[1,"cta-link"],"isSmall":[4,"is-small"]}]]],["wc-footer.cjs",[[1,"wc-footer",{"menuItems":[32]}]]],["my-component.cjs",[[1,"my-component",{"first":[1],"middle":[1],"last":[1]}]]],["wc-page-title.cjs",[[1,"wc-page-title",{"text":[1]}]]],["wc-star.cjs",[[1,"wc-star",{"size":[2],"isActive":[4,"is-active"]}]]],["wc-five-stars.cjs",[[1,"wc-five-stars",{"average":[2],"showNumber":[4,"show-number"],"size":[1],"starSize":[32],"classString":[32]}]]],["wc-post-card.cjs",[[1,"wc-post-card",{"postId":[2,"post-id"],"dataString":[1,"data-string"],"postType":[1,"post-type"],"isFeatured":[4,"is-featured"],"size":[1],"isFavorite":[32],"data":[32],"date":[32],"knowFor":[32]},[[16,"toggleLikeClick","likePostHandler"]]]]],["wc-play-trailer.cjs",[[1,"wc-play-trailer",{"text":[1]}]]],["wc-search-input.cjs",[[1,"wc-search-input",{"isOnMenu":[4,"is-on-menu"],"searchValue":[32]}]]],["wc-video-overlay.cjs",[[1,"wc-video-overlay",{"isActive":[4,"is-active"],"videoSource":[1,"video-source"],"isOpen":[32]},[[16,"openVideoOverlay","openVideoOverlayHandler"]]]]],["wc-average.cjs",[[1,"wc-average",{"percentage":[2],"dashoffset":[32]}]]],["wc-button.cjs",[[1,"wc-button",{"text":[1],"link":[1],"newTab":[4,"new-tab"],"isText":[4,"is-text"],"isLarge":[4,"is-large"]}]]],["wc-logo.cjs",[[1,"wc-logo"]]],["wc-like.cjs",[[1,"wc-like",{"fillColor":[1,"fill-color"],"strokeColor":[1,"stroke-color"],"strokeWidth":[2,"stroke-width"],"isActive":[4,"is-active"],"size":[2],"paddingStyle":[1,"padding-style"],"isAbsolute":[4,"is-absolute"],"deactivatedColor":[32],"isActiveState":[32]}]]]], options);
  });
};

exports.defineCustomElements = defineCustomElements;
