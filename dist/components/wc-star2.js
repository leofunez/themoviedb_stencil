import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';

const WC_Star = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.size = 10;
    this.isActive = true;
  }
  render() {
    return (h("svg", { width: this.size, height: this.size, viewBox: "0 0 10 10", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("path", { d: "M5 0L6.12257 3.45492H9.75528L6.81636 5.59017L7.93893 9.04508L5 6.90983L2.06107 9.04508L3.18364 5.59017L0.244718 3.45492H3.87743L5 0Z", fill: this.isActive ? "#FDD500" : "#FFFFFF" })));
  }
}, [1, "wc-star", {
    "size": [2],
    "isActive": [4, "is-active"]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-star"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-star":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_Star);
      }
      break;
  } });
}

export { WC_Star as W, defineCustomElement as d };
