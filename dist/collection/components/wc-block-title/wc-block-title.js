import { Component, Prop, h } from "@stencil/core";
export class WC_BlockTitle {
  constructor() {
    this.isSmall = false;
  }
  render() {
    return (h("div", { class: "block-title" },
      !!this.isSmall ? (h("h3", { class: "block-title__text block-title__text--is-small" }, this.text)) : (h("h2", { class: "block-title__text" }, this.text)),
      this.ctaText && h("wc-button", { text: this.ctaText, link: this.ctaLink })));
  }
  static get is() { return "wc-block-title"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-block-title.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-block-title.css"]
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
    },
    "ctaText": {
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
      "attribute": "cta-text",
      "reflect": false
    },
    "ctaLink": {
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
      "attribute": "cta-link",
      "reflect": false
    },
    "isSmall": {
      "type": "boolean",
      "mutable": false,
      "complexType": {
        "original": "boolean",
        "resolved": "boolean",
        "references": {}
      },
      "required": false,
      "optional": false,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "is-small",
      "reflect": false,
      "defaultValue": "false"
    }
  }; }
}
