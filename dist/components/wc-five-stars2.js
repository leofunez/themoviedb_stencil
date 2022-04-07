import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';
import { d as defineCustomElement$1 } from './wc-star2.js';

const wcFiveStarsCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.five-stars{position:relative;width:max-content;display:flex;align-items:center;margin:5px 0}.five-stars__container{width:auto;height:100%;position:relative;min-height:15px}.five-stars__yellow,.five-stars__white{position:absolute;height:100%;display:flex;height:auto}.five-stars__yellow{z-index:1;overflow:hidden;background-position:0 -21px}.five-stars__white{width:100%;opacity:0.3}.five-stars__number{font-size:14px;font-weight:600;margin-right:5px;background-color:#FFFFFF;color:#010215;padding:2px 8px;border-radius:4px}.five-stars--is-small .five-stars__number{font-size:12px}.five-stars--is-large .five-stars__number{font-size:16px;height:max-content}";

const WC_FiveStars = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.size = "medium";
    this.starSize = 30;
    this.classString = "";
  }
  componentWillLoad() {
    this.classString = `${this.showNumber ? 'five-stars--with-number ' : ''}${this.size ? 'five-stars--is-' + this.size : ''}`;
    this.starSize = (this.size === "small") ? 15 : (this.size === "medium" ? 20 : 30);
  }
  render() {
    const containerStyles = {
      width: `${this.starSize * 5}px`,
      height: `${this.starSize}px`
    };
    const activeStarsStyles = {
      width: `${this.average >= 0 && this.average <= 10 ? `${this.average * 10}%` : (this.average >= 10 ? "100%" : "0")}`
    };
    const averageString = (this.average >= 0 && this.average <= 10) ? `${Math.floor(this.average * 10).toString()}%` : (this.average > 10 ? "100%" : "0%");
    return (h("div", { class: `five-stars ${this.classString}` }, this.showNumber && h("span", { class: "five-stars__number" }, averageString), h("div", { class: "five-stars__container", style: containerStyles }, h("div", { class: "five-stars__yellow", style: activeStarsStyles }, h("wc-star", { size: this.starSize }), h("wc-star", { size: this.starSize }), h("wc-star", { size: this.starSize }), h("wc-star", { size: this.starSize }), h("wc-star", { size: this.starSize })), h("div", { class: "five-stars__white" }, h("wc-star", { size: this.starSize, "is-active": false }), h("wc-star", { size: this.starSize, "is-active": false }), h("wc-star", { size: this.starSize, "is-active": false }), h("wc-star", { size: this.starSize, "is-active": false }), h("wc-star", { size: this.starSize, "is-active": false })))));
  }
  static get style() { return wcFiveStarsCss; }
}, [1, "wc-five-stars", {
    "average": [2],
    "showNumber": [4, "show-number"],
    "size": [1],
    "starSize": [32],
    "classString": [32]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-five-stars", "wc-star"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-five-stars":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_FiveStars);
      }
      break;
    case "wc-star":
      if (!customElements.get(tagName)) {
        defineCustomElement$1();
      }
      break;
  } });
}

export { WC_FiveStars as W, defineCustomElement as d };
