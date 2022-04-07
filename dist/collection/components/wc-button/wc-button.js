import { Component, Prop, h } from "@stencil/core";
export class WC_Button {
  constructor() {
    this.newTab = false;
    this.isText = false;
    this.isLarge = false;
  }
  render() {
    const isTextProp = this.isText ? "cta-button cta-button--only-text" : "cta-button";
    const isLargeProp = this.isLarge ? "cta-button--is-large" : "";
    return (this.link ? (h("a", { class: `${isTextProp} ${isLargeProp} cta-button__link`, href: this.link, target: this.newTab ? "_blank" : "_self" }, this.text)) : (h("button", { class: `${isTextProp} ${isLargeProp}` }, this.text)));
  }
  static get is() { return "wc-button"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-button.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-button.css"]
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
    "link": {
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
      "attribute": "link",
      "reflect": false
    },
    "newTab": {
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
      "attribute": "new-tab",
      "reflect": false,
      "defaultValue": "false"
    },
    "isText": {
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
      "attribute": "is-text",
      "reflect": false,
      "defaultValue": "false"
    },
    "isLarge": {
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
      "attribute": "is-large",
      "reflect": false,
      "defaultValue": "false"
    }
  }; }
}
