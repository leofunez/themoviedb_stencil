import { B as BUILD, C as CSS, p as plt, w as win, a as promiseResolve, b as bootstrapLazy } from './index-29f0190e.js';
import { g as globalScripts } from './app-globals-0f993ce5.js';

/*
 Stencil Client Patch Esm v2.14.2 | MIT Licensed | https://stenciljs.com
 */
const patchEsm = () => {
    // NOTE!! This fn cannot use async/await!
    // @ts-ignore
    if (BUILD.cssVarShim && !(CSS && CSS.supports && CSS.supports('color', 'var(--c)'))) {
        // @ts-ignore
        return import(/* webpackChunkName: "polyfills-css-shim" */ './css-shim-091f949f.js').then(() => {
            if ((plt.$cssShim$ = win.__cssshim)) {
                return plt.$cssShim$.i();
            }
            else {
                // for better minification
                return 0;
            }
        });
    }
    return promiseResolve();
};

const defineCustomElements = (win, options) => {
  if (typeof window === 'undefined') return Promise.resolve();
  return patchEsm().then(() => {
  globalScripts();
  return bootstrapLazy([["wc-posts-grid",[[1,"wc-posts-grid",{"postsString":[1,"posts-string"],"type":[1],"size":[1],"refreshPosts":[4,"refresh-posts"],"posts":[32]},[[16,"togglePostCardClick","likePostHandler"]]]]],["wc-top-detail",[[1,"wc-top-detail",{"postId":[2,"post-id"],"backdrop":[1],"headline":[1],"tagline":[1],"overview":[1],"date":[1],"categories":[1],"average":[2],"type":[1],"videoSource":[1,"video-source"],"backdropBaseUrl":[32],"releaseDate":[32],"isFavorite":[32],"openVideoOverlay":[32]},[[16,"toggleLikeClick","likePostHandler"]]]]],["wc-slider",[[1,"wc-slider",{"postsString":[1,"posts-string"],"posts":[32],"backdropBaseUrl":[32],"leftPosition":[32],"innerWidth":[32],"currentIndex":[32]}]]],["wc-header",[[1,"wc-header",{"menuItems":[32]}]]],["wc-block-title",[[1,"wc-block-title",{"text":[1],"ctaText":[1,"cta-text"],"ctaLink":[1,"cta-link"],"isSmall":[4,"is-small"]}]]],["wc-footer",[[1,"wc-footer",{"menuItems":[32]}]]],["my-component",[[1,"my-component",{"first":[1],"middle":[1],"last":[1]}]]],["wc-page-title",[[1,"wc-page-title",{"text":[1]}]]],["wc-star",[[1,"wc-star",{"size":[2],"isActive":[4,"is-active"]}]]],["wc-five-stars",[[1,"wc-five-stars",{"average":[2],"showNumber":[4,"show-number"],"size":[1],"starSize":[32],"classString":[32]}]]],["wc-post-card",[[1,"wc-post-card",{"postId":[2,"post-id"],"dataString":[1,"data-string"],"postType":[1,"post-type"],"isFeatured":[4,"is-featured"],"size":[1],"isFavorite":[32],"data":[32],"date":[32],"knowFor":[32]},[[16,"toggleLikeClick","likePostHandler"]]]]],["wc-play-trailer",[[1,"wc-play-trailer",{"text":[1]}]]],["wc-search-input",[[1,"wc-search-input",{"isOnMenu":[4,"is-on-menu"],"searchValue":[32]}]]],["wc-video-overlay",[[1,"wc-video-overlay",{"isActive":[4,"is-active"],"videoSource":[1,"video-source"],"isOpen":[32]},[[16,"openVideoOverlay","openVideoOverlayHandler"]]]]],["wc-average",[[1,"wc-average",{"percentage":[2],"dashoffset":[32]}]]],["wc-button",[[1,"wc-button",{"text":[1],"link":[1],"newTab":[4,"new-tab"],"isText":[4,"is-text"],"isLarge":[4,"is-large"]}]]],["wc-logo",[[1,"wc-logo"]]],["wc-like",[[1,"wc-like",{"fillColor":[1,"fill-color"],"strokeColor":[1,"stroke-color"],"strokeWidth":[2,"stroke-width"],"isActive":[4,"is-active"],"size":[2],"paddingStyle":[1,"padding-style"],"isAbsolute":[4,"is-absolute"],"deactivatedColor":[32],"isActiveState":[32]}]]]], options);
  });
};

export { defineCustomElements };
