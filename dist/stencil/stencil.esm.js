import { B as BUILD, c as consoleDevInfo, p as plt, w as win, H, d as doc, N as NAMESPACE, a as promiseResolve, b as bootstrapLazy } from './index-29f0190e.js';
import { g as globalScripts } from './app-globals-0f993ce5.js';

/*
 Stencil Client Patch Browser v2.14.2 | MIT Licensed | https://stenciljs.com
 */
const getDynamicImportFunction = (namespace) => `__sc_import_${namespace.replace(/\s|-/g, '_')}`;
const patchBrowser = () => {
    // NOTE!! This fn cannot use async/await!
    if (BUILD.isDev && !BUILD.isTesting) {
        consoleDevInfo('Running in development mode.');
    }
    if (BUILD.cssVarShim) {
        // shim css vars
        plt.$cssShim$ = win.__cssshim;
    }
    if (BUILD.cloneNodeFix) {
        // opted-in to polyfill cloneNode() for slot polyfilled components
        patchCloneNodeFix(H.prototype);
    }
    if (BUILD.profile && !performance.mark) {
        // not all browsers support performance.mark/measure (Safari 10)
        // because the mark/measure APIs are designed to write entries to a buffer in the browser that does not exist,
        // simply stub the implementations out.
        // TODO(STENCIL-323): Remove this patch when support for older browsers is removed (breaking)
        // @ts-ignore
        performance.mark = performance.measure = () => {
            /*noop*/
        };
        performance.getEntriesByName = () => [];
    }
    // @ts-ignore
    const scriptElm = BUILD.scriptDataOpts || BUILD.safari10 || BUILD.dynamicImportShim
        ? Array.from(doc.querySelectorAll('script')).find((s) => new RegExp(`\/${NAMESPACE}(\\.esm)?\\.js($|\\?|#)`).test(s.src) ||
            s.getAttribute('data-stencil-namespace') === NAMESPACE)
        : null;
    const importMeta = import.meta.url;
    const opts = BUILD.scriptDataOpts ? scriptElm['data-opts'] || {} : {};
    if (BUILD.safari10 && 'onbeforeload' in scriptElm && !history.scrollRestoration /* IS_ESM_BUILD */) {
        // Safari < v11 support: This IF is true if it's Safari below v11.
        // This fn cannot use async/await since Safari didn't support it until v11,
        // however, Safari 10 did support modules. Safari 10 also didn't support "nomodule",
        // so both the ESM file and nomodule file would get downloaded. Only Safari
        // has 'onbeforeload' in the script, and "history.scrollRestoration" was added
        // to Safari in v11. Return a noop then() so the async/await ESM code doesn't continue.
        // IS_ESM_BUILD is replaced at build time so this check doesn't happen in systemjs builds.
        return {
            then() {
                /* promise noop */
            },
        };
    }
    if (!BUILD.safari10 && importMeta !== '') {
        opts.resourcesUrl = new URL('.', importMeta).href;
    }
    else if (BUILD.dynamicImportShim || BUILD.safari10) {
        opts.resourcesUrl = new URL('.', new URL(scriptElm.getAttribute('data-resources-url') || scriptElm.src, win.location.href)).href;
        if (BUILD.dynamicImportShim) {
            patchDynamicImport(opts.resourcesUrl, scriptElm);
        }
        if (BUILD.dynamicImportShim && !win.customElements) {
            // module support, but no custom elements support (Old Edge)
            // @ts-ignore
            return import(/* webpackChunkName: "polyfills-dom" */ './dom-a385e381.js').then(() => opts);
        }
    }
    return promiseResolve(opts);
};
const patchDynamicImport = (base, orgScriptElm) => {
    const importFunctionName = getDynamicImportFunction(NAMESPACE);
    try {
        // test if this browser supports dynamic imports
        // There is a caching issue in V8, that breaks using import() in Function
        // By generating a random string, we can workaround it
        // Check https://bugs.chromium.org/p/chromium/issues/detail?id=990810 for more info
        win[importFunctionName] = new Function('w', `return import(w);//${Math.random()}`);
    }
    catch (e) {
        // this shim is specifically for browsers that do support "esm" imports
        // however, they do NOT support "dynamic" imports
        // basically this code is for old Edge, v18 and below
        const moduleMap = new Map();
        win[importFunctionName] = (src) => {
            const url = new URL(src, base).href;
            let mod = moduleMap.get(url);
            if (!mod) {
                const script = doc.createElement('script');
                script.type = 'module';
                script.crossOrigin = orgScriptElm.crossOrigin;
                script.src = URL.createObjectURL(new Blob([`import * as m from '${url}'; window.${importFunctionName}.m = m;`], {
                    type: 'application/javascript',
                }));
                mod = new Promise((resolve) => {
                    script.onload = () => {
                        resolve(win[importFunctionName].m);
                        script.remove();
                    };
                });
                moduleMap.set(url, mod);
                doc.head.appendChild(script);
            }
            return mod;
        };
    }
};
const patchCloneNodeFix = (HTMLElementPrototype) => {
    const nativeCloneNodeFn = HTMLElementPrototype.cloneNode;
    HTMLElementPrototype.cloneNode = function (deep) {
        if (this.nodeName === 'TEMPLATE') {
            return nativeCloneNodeFn.call(this, deep);
        }
        const clonedNode = nativeCloneNodeFn.call(this, false);
        const srcChildNodes = this.childNodes;
        if (deep) {
            for (let i = 0; i < srcChildNodes.length; i++) {
                // Node.ATTRIBUTE_NODE === 2, and checking because IE11
                if (srcChildNodes[i].nodeType !== 2) {
                    clonedNode.appendChild(srcChildNodes[i].cloneNode(true));
                }
            }
        }
        return clonedNode;
    };
};

patchBrowser().then(options => {
  globalScripts();
  return bootstrapLazy([["wc-posts-grid",[[1,"wc-posts-grid",{"postsString":[1,"posts-string"],"type":[1],"size":[1],"refreshPosts":[4,"refresh-posts"],"posts":[32]},[[16,"togglePostCardClick","likePostHandler"]]]]],["wc-top-detail",[[1,"wc-top-detail",{"postId":[2,"post-id"],"backdrop":[1],"headline":[1],"tagline":[1],"overview":[1],"date":[1],"categories":[1],"average":[2],"type":[1],"videoSource":[1,"video-source"],"backdropBaseUrl":[32],"releaseDate":[32],"isFavorite":[32],"openVideoOverlay":[32]},[[16,"toggleLikeClick","likePostHandler"]]]]],["wc-slider",[[1,"wc-slider",{"postsString":[1,"posts-string"],"posts":[32],"backdropBaseUrl":[32],"leftPosition":[32],"innerWidth":[32],"currentIndex":[32]}]]],["wc-header",[[1,"wc-header",{"menuItems":[32]}]]],["wc-block-title",[[1,"wc-block-title",{"text":[1],"ctaText":[1,"cta-text"],"ctaLink":[1,"cta-link"],"isSmall":[4,"is-small"]}]]],["wc-footer",[[1,"wc-footer",{"menuItems":[32]}]]],["my-component",[[1,"my-component",{"first":[1],"middle":[1],"last":[1]}]]],["wc-page-title",[[1,"wc-page-title",{"text":[1]}]]],["wc-star",[[1,"wc-star",{"size":[2],"isActive":[4,"is-active"]}]]],["wc-five-stars",[[1,"wc-five-stars",{"average":[2],"showNumber":[4,"show-number"],"size":[1],"starSize":[32],"classString":[32]}]]],["wc-post-card",[[1,"wc-post-card",{"postId":[2,"post-id"],"dataString":[1,"data-string"],"postType":[1,"post-type"],"isFeatured":[4,"is-featured"],"size":[1],"isFavorite":[32],"data":[32],"date":[32],"knowFor":[32]},[[16,"toggleLikeClick","likePostHandler"]]]]],["wc-play-trailer",[[1,"wc-play-trailer",{"text":[1]}]]],["wc-search-input",[[1,"wc-search-input",{"isOnMenu":[4,"is-on-menu"],"searchValue":[32]}]]],["wc-video-overlay",[[1,"wc-video-overlay",{"isActive":[4,"is-active"],"videoSource":[1,"video-source"],"isOpen":[32]},[[16,"openVideoOverlay","openVideoOverlayHandler"]]]]],["wc-average",[[1,"wc-average",{"percentage":[2],"dashoffset":[32]}]]],["wc-button",[[1,"wc-button",{"text":[1],"link":[1],"newTab":[4,"new-tab"],"isText":[4,"is-text"],"isLarge":[4,"is-large"]}]]],["wc-logo",[[1,"wc-logo"]]],["wc-like",[[1,"wc-like",{"fillColor":[1,"fill-color"],"strokeColor":[1,"stroke-color"],"strokeWidth":[2,"stroke-width"],"isActive":[4,"is-active"],"size":[2],"paddingStyle":[1,"padding-style"],"isAbsolute":[4,"is-absolute"],"deactivatedColor":[32],"isActiveState":[32]}]]]], options);
});
