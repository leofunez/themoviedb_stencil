import { proxyCustomElement, HTMLElement, createEvent, h } from '@stencil/core/internal/client';
import { g as getPostsOnStorage } from './date-format.js';
import { d as defineCustomElement$6 } from './wc-average2.js';
import { d as defineCustomElement$5 } from './wc-five-stars2.js';
import { d as defineCustomElement$4 } from './wc-like2.js';
import { d as defineCustomElement$3 } from './wc-post-card2.js';
import { d as defineCustomElement$2 } from './wc-star2.js';

const wcPostsGridCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.list-posts{display:grid;grid-gap:60px 20px;grid-template-columns:1fr;margin-bottom:120px;max-width:initial}.list-posts--is-small{grid-gap:20px}.list-posts--is-large{grid-template-columns:repeat(auto-fill, minmax(140px, 1fr))}@media screen and (min-width: 480px){.list-posts--is-large{grid-template-columns:repeat(auto-fill, minmax(180px, 1fr))}}.list-posts--is-featured{display:grid;grid-template-columns:repeat(auto-fill, minmax(140px, 1fr));grid-template-rows:repeat(2, 1fr);grid-gap:20px}.list-posts--is-featured>wc-post-card:nth-child(1){grid-row:1/-1;grid-column:1/-1}@media screen and (min-width: 580px){.list-posts--is-featured>wc-post-card:nth-child(1){grid-column:1/3}}@media screen and (min-width: 1280px){.list-posts--is-featured{grid-template-columns:2fr 1fr 1fr 1fr 1fr 1fr}.list-posts--is-featured>wc-post-card:nth-child(1){grid-column:1}}";

const WC_PostsGrid = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.postsInLocalStorage = createEvent(this, "postsInLocalStorage", 7);
    // Props
    this.postsString = "[]";
    this.type = "movie";
    this.size = "large";
    this.refreshPosts = false;
    // State
    this.posts = [];
  }
  // Lifecycle
  componentWillLoad() {
    this.postsStringChanged();
  }
  // Methods
  postsStringChanged() {
    if (this.postsString) {
      const { posts = [] } = JSON.parse(this.postsString);
      this.posts = this.size === "featured" ? [...posts.slice(0, 11)] : [...posts];
    }
  }
  likePostHandler(event) {
    const { detail } = event;
    if (this.refreshPosts) {
      this.updateFavPostsGrid(detail);
      this.onPostsInLocalStorage();
    }
  }
  onPostsInLocalStorage() {
    const ammount = getPostsOnStorage();
    this.postsInLocalStorage.emit(ammount);
  }
  updateFavPostsGrid(params) {
    const { postId } = params;
    let newPosts = this.posts.filter((post) => {
      return post.id !== ((typeof post.id === "string") ? postId.toString() : postId);
    });
    this.posts = [];
    this.posts = newPosts;
  }
  render() {
    var _a;
    if (!((_a = this.posts) === null || _a === void 0 ? void 0 : _a.length))
      return null;
    return (h("section", { class: `list-posts list-posts--is-${this.size}` }, this.posts.map((post, index) => {
      return (h("wc-post-card", { "post-id": parseInt(post.id), "post-type": this.type, "data-string": JSON.stringify(post), "is-featured": (this.size === "featured" && index === 0) ? true : false, size: (this.size === "featured" && index === 0) ? "large" : "medium" }));
    })));
  }
  static get watchers() { return {
    "postsString": ["postsStringChanged"]
  }; }
  static get style() { return wcPostsGridCss; }
}, [1, "wc-posts-grid", {
    "postsString": [1, "posts-string"],
    "type": [1],
    "size": [1],
    "refreshPosts": [4, "refresh-posts"],
    "posts": [32]
  }, [[16, "togglePostCardClick", "likePostHandler"]]]);
function defineCustomElement$1() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-posts-grid", "wc-average", "wc-five-stars", "wc-like", "wc-post-card", "wc-star"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-posts-grid":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_PostsGrid);
      }
      break;
    case "wc-average":
      if (!customElements.get(tagName)) {
        defineCustomElement$6();
      }
      break;
    case "wc-five-stars":
      if (!customElements.get(tagName)) {
        defineCustomElement$5();
      }
      break;
    case "wc-like":
      if (!customElements.get(tagName)) {
        defineCustomElement$4();
      }
      break;
    case "wc-post-card":
      if (!customElements.get(tagName)) {
        defineCustomElement$3();
      }
      break;
    case "wc-star":
      if (!customElements.get(tagName)) {
        defineCustomElement$2();
      }
      break;
  } });
}

const WcPostsGrid = WC_PostsGrid;
const defineCustomElement = defineCustomElement$1;

export { WcPostsGrid, defineCustomElement };
