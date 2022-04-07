import { proxyCustomElement, HTMLElement, createEvent, h } from '@stencil/core/internal/client';

const COLORS = Object.freeze({
  RED: "#FF004D",
  WHITE: "#FFFFFF",
  YELLOW: "#FFD700",
  DARK: "#01043B",
  DARKER: "#03041C",
  DARKEST: "#010215",
  LIGTH: "#787AAC"
});

const wcLikeCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.like{position:relative;background:none;cursor:pointer;border:0;padding:0;opacity:1;transition:all 0.2s ease-in-out;z-index:2;display:flex;align-items:center;justify-content:center;width:32px;height:32px}.like:hover{animation-name:scaleHeart;animation-iteration-count:infinite;animation-duration:1s}.like--is-absolute{position:absolute;right:0;top:0}@keyframes scaleHeart{0%{transform:scale(1)}50%{transform:scale(1.1)}100%{transform:scale(1)}}";

const WC_Like = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.toggleLikeClick = createEvent(this, "toggleLikeClick", 7);
    this.fillColor = COLORS.RED;
    this.strokeColor = COLORS.DARKEST;
    this.strokeWidth = 2;
    this.isActive = false;
    this.size = 28;
    this.deactivatedColor = COLORS.WHITE;
    this.isActiveState = false;
  }
  componentWillLoad() {
    this.isActiveState = this.isActive;
  }
  onClickHandler() {
    this.isActiveState = !this.isActiveState;
    this.toggleLikeClick.emit(this.isActiveState);
  }
  isActivePropHandler() {
    this.isActiveState = this.isActive;
  }
  render() {
    const positionString = this.isAbsolute ? "like--is-absolute" : "";
    const activeString = this.isActive ? "like--is-active" : "";
    return (h("button", { onClick: this.onClickHandler.bind(this), class: `like ${positionString} ${activeString}`, style: {
        width: `${this.size.toString()}px`,
        height: `${(this.size + 2).toString()}px`,
        padding: this.paddingStyle || ""
      } }, h("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", fill: "none" }, h("path", { d: "M15.1853 4.42391L16 5.5684L16.8147 4.42391C18.2732 2.37498 20.5057 1 23.113 1C27.4628 1 31 4.54341 31 8.891V9.25078L16.0076 26.4772L1 9.2505V8.891C1 4.54341 4.53716 1 8.887 1C11.4943 1 13.7268 2.37498 15.1853 4.42391Z", fill: this.isActiveState ? this.fillColor : 'transparent', stroke: this.isActiveState ? this.fillColor : this.deactivatedColor, "stroke-width": this.strokeWidth }))));
  }
  static get watchers() { return {
    "isActive": ["isActivePropHandler"]
  }; }
  static get style() { return wcLikeCss; }
}, [1, "wc-like", {
    "fillColor": [1, "fill-color"],
    "strokeColor": [1, "stroke-color"],
    "strokeWidth": [2, "stroke-width"],
    "isActive": [4, "is-active"],
    "size": [2],
    "paddingStyle": [1, "padding-style"],
    "isAbsolute": [4, "is-absolute"],
    "deactivatedColor": [32],
    "isActiveState": [32]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-like"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-like":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_Like);
      }
      break;
  } });
}

export { WC_Like as W, defineCustomElement as d };
