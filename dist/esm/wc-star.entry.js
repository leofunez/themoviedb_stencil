import { r as registerInstance, h } from './index-29f0190e.js';

const WC_Star = class {
  constructor(hostRef) {
    registerInstance(this, hostRef);
    this.size = 10;
    this.isActive = true;
  }
  render() {
    return (h("svg", { width: this.size, height: this.size, viewBox: "0 0 10 10", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, h("path", { d: "M5 0L6.12257 3.45492H9.75528L6.81636 5.59017L7.93893 9.04508L5 6.90983L2.06107 9.04508L3.18364 5.59017L0.244718 3.45492H3.87743L5 0Z", fill: this.isActive ? "#FDD500" : "#FFFFFF" })));
  }
};

export { WC_Star as wc_star };
