import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';
import { d as defineCustomElement$2 } from './wc-logo2.js';

const wcFooterCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.main-footer{padding:20px 0;background-color:#01043B;background-image:linear-gradient(to bottom, #010215, #01043B);position:relative;z-index:0;overflow:hidden}.main-footer__vector{position:absolute;width:100%;height:200%;bottom:0;left:0;opacity:0.4}.main-footer__vector svg{width:100%}.main-footer .wrapper{display:grid;justify-content:center;grid-gap:40px;text-align:center;z-index:1}.main-footer .main-menu{padding-bottom:20px}.main-footer .main-menu__link:hover{color:#0047FF}.main-footer__copy{padding-bottom:20px;max-width:300px;font-size:14px}.main-footer__copy a{font-weight:600}.main-footer__copy a:hover{color:#00FDEE}.main-footer__copy span{color:#00FDEE}@media screen and (min-width: 580px){.main-footer{padding-top:150px}.main-footer__copy{max-width:initial;font-size:16px}}";

const WC_Footer = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.menuItems = [
      {
        text: "Home",
        link: "/",
        active: true
      },
      {
        text: "Movies",
        link: "/movies",
        active: false
      },
      {
        text: "TV Shows",
        link: "/tv-shows",
        active: false
      },
      {
        text: "People",
        link: "/people",
        active: false
      },
      {
        text: "Favorites",
        link: "/favorites",
        active: false
      }
    ];
  }
  render() {
    return (h("footer", { class: "main-footer" }, h("div", { class: "wrapper" }, h("wc-logo", null), h("nav", { class: "main-menu" }, h("ul", { class: "main-menu__list" }, this.menuItems.map((item) => (h("li", { class: "main-menu__item" }, h("a", { class: "main-menu__link", href: item.link }, item.text)))))), h("p", { class: "main-footer__copy" }, "Designed on ", h("a", { href: "https://www.figma.com", target: "_blank" }, "Figma"), "and built on ", h("a", { href: "https://angular.io", target: "_blank" }, "Angular"), "with ", h("span", null, "\u2764"), " by", h("a", { href: "https://www.leonardofunez.com", title: "Leonardo Funez" }, "Leonardo Funez"))), h("div", { class: "main-footer__vector" }, h("svg", { width: "5076", height: "1423", viewBox: "0 0 5076 1423", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("g", { "clip-path": "url(#clip0_108_3)" }, h("path", { d: "M960.895 1081.2L5 759.818V888.371L960.895 1499L2500.44 539.44L3470.12 677.176L4527.12 443.025L5074 718.497V415.478L4527.12 39L3442.54 594.535L2477.46 351.201L960.895 1081.2Z", fill: "#0047FF" }), h("path", { d: "M653.47 686.822L0 1155.4L653.47 833.827L1268.5 1307L2839.71 475.503L3651.74 1104.87L4204.31 741.949L5074 902.736L4156.26 521.442L3651.74 833.827L2815.69 402L1268.5 1012.99L653.47 686.822Z", fill: "#00FDEE" }), h("path", { d: "M1426.06 585.085L0 1040.58L1403.06 865.742L2511.7 1151L3960.76 516.07L4876.19 989.967L5074 865.742V585.085L4876.19 677.103L3960.76 171L2511.7 1040.58L1426.06 585.085Z", fill: "#FF004D" })), h("defs", null, h("clipPath", { id: "clip0_108_3" }, h("rect", { width: "5076", height: "1423", fill: "white" })))))));
  }
  static get style() { return wcFooterCss; }
}, [1, "wc-footer", {
    "menuItems": [32]
  }]);
function defineCustomElement$1() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-footer", "wc-logo"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-footer":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_Footer);
      }
      break;
    case "wc-logo":
      if (!customElements.get(tagName)) {
        defineCustomElement$2();
      }
      break;
  } });
}

const WcFooter = WC_Footer;
const defineCustomElement = defineCustomElement$1;

export { WcFooter, defineCustomElement };
