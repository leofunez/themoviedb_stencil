'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-bcb38ba1.js');

const WC_Star = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.size = 10;
    this.isActive = true;
  }
  render() {
    return (index.h("svg", { width: this.size, height: this.size, viewBox: "0 0 10 10", fill: "none", xmlns: "http://www.w3.org/2000/svg" }, index.h("path", { d: "M5 0L6.12257 3.45492H9.75528L6.81636 5.59017L7.93893 9.04508L5 6.90983L2.06107 9.04508L3.18364 5.59017L0.244718 3.45492H3.87743L5 0Z", fill: this.isActive ? "#FDD500" : "#FFFFFF" })));
  }
};

exports.wc_star = WC_Star;
