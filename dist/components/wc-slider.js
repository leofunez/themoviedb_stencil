import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';
import { P as PATHS } from './paths.js';
import { d as defineCustomElement$4 } from './wc-button2.js';
import { d as defineCustomElement$3 } from './wc-five-stars2.js';
import { d as defineCustomElement$2 } from './wc-star2.js';

const wcSliderCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.posts-slider{position:relative;overflow:hidden;border-radius:8px;margin-bottom:60px;padding-bottom:100vh;height:0;max-width:initial}.posts-slider:before{content:\"\";height:100%;position:absolute;width:100%;left:0;background-image:linear-gradient(to bottom, #0205C48F, #010215);z-index:1}.posts-slider .wrapper{position:relative}.posts-slider__arrow{cursor:pointer;position:absolute;z-index:3;height:100%;width:80px;padding:0;background-color:transparent;border:0;left:0}.posts-slider__arrow:before,.posts-slider__arrow:after{content:\"\";position:absolute;background-color:#FFFFFF;height:20px;width:1px;transform:rotate(40deg);top:calc(50% - 15px)}.posts-slider__arrow:after{transform:rotate(-40deg);top:50%}.posts-slider__arrow--is-right{left:auto;right:0;transform:rotate(-180deg)}.posts-slider__items{position:absolute;height:100%;display:flex;transition:all 0.4s ease-in-out}.posts-slider__item{flex-basis:100%;position:relative}.posts-slider__item--is-active .posts-slider__background{transform:scale(1);opacity:1;transition:0.4s all 0.2s ease-in-out}.posts-slider__item--is-active .posts-slider__info{opacity:1;bottom:0}.posts-slider__background{position:absolute;width:100%;height:100%;left:0;top:0;transition:0s all 0.4s ease-in-out;transform:scale(2.5);opacity:0;background-repeat:no-repeat;background-position:center;background-size:cover}.posts-slider__info{position:absolute;bottom:100px;left:0;right:0;z-index:2;margin-inline:auto;padding:0 20px 80px 20px;width:min(100%, 900px);display:flex;flex-direction:column;align-items:center;text-align:center;opacity:0;transition:0.4s all 0.2s ease-in-out}.posts-slider__type{text-transform:uppercase;color:#FFFFFF;border-radius:4px;padding:5px 10px;background-color:#FF004D;font-size:11px;font-weight:500}.posts-slider__title{font-size:40px;line-height:1;margin:15px 0 15px}.posts-slider__description{margin:0 0 20px;line-height:1.6;font-size:16px}.posts-slider__date{display:block;margin-top:20px}.posts-slider wc-five-stars{margin-bottom:20px}@media screen and (min-width: 780px){.posts-slider__title{font-size:50px}}@media screen and (min-width: 1280px){.posts-slider{padding-bottom:90vh}.posts-slider__title{font-size:60px}}";

const WC_Slider = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    // State
    this.posts = [];
    this.backdropBaseUrl = PATHS.backdropUrl;
    this.leftPosition = 0;
    this.innerWidth = 0;
    this.currentIndex = 0;
  }
  // Lifecycle
  componentWillLoad() {
    this.postsStringChanged();
    this.onResize();
  }
  // Watchers
  postsStringChanged() {
    if (this.postsString)
      this.posts = JSON.parse(this.postsString);
  }
  // Methods
  onResize() {
    this.innerWidth = window.innerWidth || 0;
    this.leftPosition = this.innerWidth * this.currentIndex;
  }
  moveSlider(status) {
    if (status) {
      (this.currentIndex === this.posts.length - 1) ? this.currentIndex = 0 : this.currentIndex++;
    }
    else {
      (this.currentIndex === 0) ? this.currentIndex = this.posts.length - 1 : this.currentIndex--;
    }
    this.leftPosition = this.innerWidth * this.currentIndex;
  }
  render() {
    var _a, _b;
    const itemsStyles = {
      left: `-${this.leftPosition}px`,
      width: ((_a = this.posts) === null || _a === void 0 ? void 0 : _a.length) ? `${this.posts.length * this.innerWidth}px` : '0'
    };
    if (!((_b = this.posts) === null || _b === void 0 ? void 0 : _b.length))
      return null;
    return (h("section", { class: "posts-slider" }, h("button", { class: "posts-slider__arrow", onClick: () => this.moveSlider(false) }), h("button", { class: "posts-slider__arrow posts-slider__arrow--is-right", onClick: () => this.moveSlider(true) }), h("div", { class: "posts-slider__items", style: itemsStyles }, this.posts.map((post, index) => {
      const styleBackgroundImage = { backgroundImage: `url(${this.backdropBaseUrl}${post.backdrop_path})` };
      return (h("article", { class: index === this.currentIndex ? "posts-slider__item posts-slider__item--is-active" : "posts-slider__item" }, h("div", { class: "posts-slider__background", style: styleBackgroundImage }), h("div", { class: "posts-slider__info" }, post.media_type && h("span", { class: "posts-slider__type" }, post.media_type === "tv" ? "TV Show" : post.media_type), h("h2", { class: "posts-slider__title" }, post.title || post.name), h("p", { class: "posts-slider__description" }, post === null || post === void 0 ? void 0 : post.overview), h("wc-five-stars", { average: post.vote_average, size: "medium" }), h("wc-button", { "is-text": true, text: "Learn more \u2192", link: post.media_type === 'tv' ? 'tv-show/' + post.id : 'movie/' + post.id }))));
    }))));
  }
  static get watchers() { return {
    "postsString": ["postsStringChanged"]
  }; }
  static get style() { return wcSliderCss; }
}, [1, "wc-slider", {
    "postsString": [1, "posts-string"],
    "posts": [32],
    "backdropBaseUrl": [32],
    "leftPosition": [32],
    "innerWidth": [32],
    "currentIndex": [32]
  }]);
function defineCustomElement$1() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-slider", "wc-button", "wc-five-stars", "wc-star"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-slider":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_Slider);
      }
      break;
    case "wc-button":
      if (!customElements.get(tagName)) {
        defineCustomElement$4();
      }
      break;
    case "wc-five-stars":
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

const WcSlider = WC_Slider;
const defineCustomElement = defineCustomElement$1;

export { WcSlider, defineCustomElement };
