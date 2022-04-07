import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';

const wcAverageCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.average{width:48px;height:48px;position:relative}.average__outer{height:48px;width:48px;border-radius:50%;background-color:#1f2048}.average__inner{height:47px;width:47px;border-radius:50%;display:flex;align-items:center;justify-content:center}.average__number{font-weight:600;color:#FFFFFF;font-size:12px}.average__percentage{font-size:8px;font-weight:bold;font-family:arial}.average svg{position:absolute;left:-6px;top:-6px;transform:rotate(-90deg)}.average circle{fill:none;stroke-width:3px;stroke-dasharray:140;transition:all 2s ease-in-out}";

const WC_Average = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.dashoffset = 0;
    this.percentage = 0;
  }
  componentWillLoad() {
    const totalOffset = 140;
    this.dashoffset = totalOffset - (totalOffset * (this.percentage / 10));
  }
  render() {
    return (h("div", { class: "average" }, h("div", { class: "average__outer" }, h("div", { class: "average__inner" }, h("span", { class: "average__number" }, Math.floor(this.percentage * 10), h("i", { class: "average__percentage" }, "%")))), h("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "60px", height: "60px" }, h("defs", null, h("linearGradient", { id: "GradientColor" }, h("stop", { offset: "0%", "stop-color": "#FF004D" }), h("stop", { offset: "100%", "stop-color": "#FF004D" }))), h("circle", { cx: "30", cy: "30", r: "22", "stroke-linecap": "round", stroke: "#121333", "stroke-dashoffset": 0 }), h("circle", { cx: "30", cy: "30", r: "22", "stroke-linecap": "round", stroke: "red", "stroke-dashoffset": this.dashoffset }))));
  }
  static get style() { return wcAverageCss; }
}, [1, "wc-average", {
    "percentage": [2],
    "dashoffset": [32]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-average"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-average":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_Average);
      }
      break;
  } });
}

export { WC_Average as W, defineCustomElement as d };
