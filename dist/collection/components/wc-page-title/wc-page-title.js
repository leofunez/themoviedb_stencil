import { Component, Prop, h } from "@stencil/core";
export class WC_PageTitle {
  render() {
    return (h("h1", { class: "page-title" }, this.text));
  }
  static get is() { return "wc-page-title"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-page-title.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-page-title.css"]
  }; }
  static get properties() { return {
    "text": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "string",
        "resolved": "string",
        "references": {}
      },
      "required": false,
      "optional": false,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "text",
      "reflect": false
    }
  }; }
}
