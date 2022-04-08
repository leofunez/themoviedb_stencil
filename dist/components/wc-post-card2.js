import { proxyCustomElement, HTMLElement, createEvent, h } from '@stencil/core/internal/client';
import { d as dateFormat, s as storagePost, c as checkStoragePost } from './date-format.js';
import { d as defineCustomElement$4 } from './wc-average2.js';
import { d as defineCustomElement$3 } from './wc-five-stars2.js';
import { d as defineCustomElement$2 } from './wc-like2.js';
import { d as defineCustomElement$1 } from './wc-star2.js';

const wcPostCardCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.post-card{position:relative}.post-card__thumbnail{margin:0;border-radius:8px;overflow:hidden;display:flex;position:relative;cursor:pointer}.post-card__thumbnail:before{content:\"\";position:absolute;width:100%;height:50%;left:0;top:0;background-image:linear-gradient(#010215DB, transparent);z-index:2}.post-card__thumbnail:hover img{opacity:0.6}.post-card wc-like{position:absolute;z-index:3;right:0;top:0}.post-card__img{object-fit:cover;width:100%;height:auto;transition:all 0.3s ease-in-out}.post-card__average{position:absolute;font-weight:600;background-color:#1f2048;border-radius:50%;text-align:center;font-size:14px;min-width:40px;padding:12px 10px;top:-10px;right:10px}.post-card wc-average{position:absolute;top:-10px;right:10px}.post-card__info{position:relative;padding:5px 15px 0 0}.post-card__date{font-size:12px;color:#A4A5CA}.post-card__title{margin:5px 0 0;line-height:1.4;font-size:16px}.post-card__title--is-featured{font-size:24px}.post-card__title a{color:#FFFFFF}.post-card__description{font-size:14px;line-height:1.4;color:#A4A5CA;margin:10px 0 0}.post-card--is-mini-card wc-like{right:auto;left:29%;top:2px}.post-card--is-mini-card .post-card__content{display:grid;grid-template-columns:30% 1fr;grid-gap:15px}.post-card--is-mini-card .post-card__title{font-size:14px}.post-card--is-large .post-card__title{font-size:20px}.post-card--is-large .post-card__date{font-size:14px}";

const WC_PostCard = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.togglePostCardClick = createEvent(this, "togglePostCardClick", 7);
    this.dataString = "";
    this.isFeatured = false;
    this.size = "medium";
    // State
    this.isFavorite = false;
  }
  // Lifecycle
  componentWillLoad() {
    var _a;
    this.dataStringPropChanged();
    this.updateIsFavoriteState();
    const knowForString = ((_a = this.data.known_for) === null || _a === void 0 ? void 0 : _a.map((item) => item.title || item.name).join(", ")) || `${this.data.character}`;
    this.knowFor = this.postType === "person" ? knowForString : "";
  }
  componentDidLoad() {
    this.updateIsFavoriteState();
  }
  componentDidUpdate() {
    this.updateIsFavoriteState();
  }
  // Methods
  dataStringPropChanged() {
    if (this.dataString) {
      this.data = JSON.parse(this.dataString);
      this.date = dateFormat(this.data.release_date || this.data.first_air_date);
    }
  }
  likePostHandler() {
    this.isFavorite = !this.isFavorite;
    storagePost(this.postType, this.postId);
  }
  onPostClickHandler() {
    const params = {
      postId: this.postId,
      postFavoriteState: this.isFavorite,
      postType: this.postType
    };
    this.togglePostCardClick.emit(params);
  }
  updateIsFavoriteState() {
    this.isFavorite = checkStoragePost(this.postType, this.postId);
  }
  render() {
    const likeSizeStyle = {
      "mini-card": 30,
      "small": 32,
      "medium": 40,
      "large": 46
    };
    const likePaddingStyle = (this.size === "mini-card") ? "5px" : "10px 10px 7px 7px";
    if (!this.data)
      return null;
    return (h("article", { class: this.size ? `post-card post-card--is-${this.size}` : "post-card", onClick: this.onPostClickHandler.bind(this) }, h("wc-like", { size: likeSizeStyle[this.size], "padding-style": likePaddingStyle, isActive: this.isFavorite, isAbsolute: true }), h("a", { class: "post-card__content", href: `/${this.postType}/${this.postId}` }, h("figure", { class: "post-card__thumbnail" }, h("img", { class: "post-card__img", src: `https://image.tmdb.org/t/p/w500/${this.data.poster_path || this.data.profile_path}`, alt: this.data.title })), h("div", { class: "post-card__info" }, this.size !== "mini-card" && this.postType !== "person" && (h("wc-average", { percentage: this.data.vote_average })), this.postType !== "person" && (h("wc-five-stars", { average: this.data.vote_average, size: this.size === "mini-card" ? "small" : this.size, showNumber: this.size === "mini-card" })), this.postType !== "person" && h("time", { class: "post-card__date" }, this.date), h("h2", { class: this.isFeatured ? "post-card__title post-card__title--is-featured" : "post-card__title" }, this.data.title || this.data.name), this.postType === "person" && (h("p", { class: "post-card__description" }, this.knowFor)), this.isFeatured && (h("p", { class: "post-card__description" }, this.data.overview))))));
  }
  static get watchers() { return {
    "dataString": ["dataStringPropChanged"]
  }; }
  static get style() { return wcPostCardCss; }
}, [1, "wc-post-card", {
    "postId": [2, "post-id"],
    "dataString": [1, "data-string"],
    "postType": [1, "post-type"],
    "isFeatured": [4, "is-featured"],
    "size": [1],
    "isFavorite": [32],
    "data": [32],
    "date": [32],
    "knowFor": [32]
  }, [[0, "toggleLikeClick", "likePostHandler"]]]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-post-card", "wc-average", "wc-five-stars", "wc-like", "wc-star"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-post-card":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_PostCard);
      }
      break;
    case "wc-average":
      if (!customElements.get(tagName)) {
        defineCustomElement$4();
      }
      break;
    case "wc-five-stars":
      if (!customElements.get(tagName)) {
        defineCustomElement$3();
      }
      break;
    case "wc-like":
      if (!customElements.get(tagName)) {
        defineCustomElement$2();
      }
      break;
    case "wc-star":
      if (!customElements.get(tagName)) {
        defineCustomElement$1();
      }
      break;
  } });
}

export { WC_PostCard as W, defineCustomElement as d };
