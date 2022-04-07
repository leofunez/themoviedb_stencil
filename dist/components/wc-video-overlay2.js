import { proxyCustomElement, HTMLElement, createEvent, h } from '@stencil/core/internal/client';

const wcVideoOverlayCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.video-overlay{position:fixed;width:100%;height:100%;left:0;top:0;z-index:6}.video-overlay:before{content:\"\";position:absolute;left:0;top:0;width:100%;height:100%;background-color:#010215;opacity:0.8}.video-overlay__content{background-color:#010215;width:min(1280px, 100% - 40px);height:0;padding-bottom:53%;margin:auto;position:absolute;inset:0}@media screen and (min-width: 780px){.video-overlay__content{padding-bottom:580px}}.video-overlay__close{position:absolute;right:0;top:-30px;color:#FFFFFF;background:none;border:0;font-weight:600;font-size:18px;cursor:pointer;display:flex}.video-overlay__close-icon{font-style:normal;transform:rotate(0);transition:all 0.2s ease-in-out;display:block;margin-left:8px}.video-overlay__close:hover .video-overlay__close-icon{transform:rotate(90deg)}.video-overlay__iframe{position:absolute;width:100%;height:100%;left:0;top:0}";

const WC_VideoOverlay = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.closeVideoOverlay = createEvent(this, "closeVideoOverlay", 7);
    this.isActive = false;
    this.videoSource = "";
    this.isOpen = false;
  }
  // Lifecycle
  componentWillLoad() {
    this.isOpen = this.isActive || false;
  }
  closeVideoHandler() {
    this.closeVideoOverlay.emit(false);
    this.isOpen = false;
  }
  openVideoOverlayHandler() {
    this.isOpen = true;
  }
  render() {
    return (this.isOpen && this.videoSource && (h("div", { class: "video-overlay" }, h("div", { class: "video-overlay__content" }, h("button", { class: "video-overlay__close", onClick: this.closeVideoHandler.bind(this) }, "Close ", h("i", { class: "video-overlay__close-icon" }, "\u2715")), h("iframe", { class: "video-overlay__iframe", width: "100%", height: "100%", src: this.videoSource, frameborder: "0", allowfullScreen: true })))));
  }
  static get style() { return wcVideoOverlayCss; }
}, [1, "wc-video-overlay", {
    "isActive": [4, "is-active"],
    "videoSource": [1, "video-source"],
    "isOpen": [32]
  }, [[16, "openVideoOverlay", "openVideoOverlayHandler"]]]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-video-overlay"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-video-overlay":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_VideoOverlay);
      }
      break;
  } });
}

export { WC_VideoOverlay as W, defineCustomElement as d };
