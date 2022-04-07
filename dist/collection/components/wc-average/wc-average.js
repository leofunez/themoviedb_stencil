import { Component, Prop, State, h } from "@stencil/core";
export class WC_Average {
  constructor() {
    this.dashoffset = 0;
    this.percentage = 0;
  }
  componentWillLoad() {
    const totalOffset = 140;
    this.dashoffset = totalOffset - (totalOffset * (this.percentage / 10));
  }
  render() {
    return (h("div", { class: "average" },
      h("div", { class: "average__outer" },
        h("div", { class: "average__inner" },
          h("span", { class: "average__number" },
            Math.floor(this.percentage * 10),
            h("i", { class: "average__percentage" }, "%")))),
      h("svg", { xmlns: "http://www.w3.org/2000/svg", version: "1.1", width: "60px", height: "60px" },
        h("defs", null,
          h("linearGradient", { id: "GradientColor" },
            h("stop", { offset: "0%", "stop-color": "#FF004D" }),
            h("stop", { offset: "100%", "stop-color": "#FF004D" }))),
        h("circle", { cx: "30", cy: "30", r: "22", "stroke-linecap": "round", stroke: "#121333", "stroke-dashoffset": 0 }),
        h("circle", { cx: "30", cy: "30", r: "22", "stroke-linecap": "round", stroke: "red", "stroke-dashoffset": this.dashoffset }))));
  }
  static get is() { return "wc-average"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-average.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-average.css"]
  }; }
  static get properties() { return {
    "percentage": {
      "type": "number",
      "mutable": false,
      "complexType": {
        "original": "number",
        "resolved": "number",
        "references": {}
      },
      "required": false,
      "optional": false,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "percentage",
      "reflect": false,
      "defaultValue": "0"
    }
  }; }
  static get states() { return {
    "dashoffset": {}
  }; }
}
