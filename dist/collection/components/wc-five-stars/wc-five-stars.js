import { Component, Prop, State, h } from "@stencil/core";
export class WC_FiveStars {
  constructor() {
    this.size = "medium";
    this.starSize = 30;
    this.classString = "";
  }
  componentWillLoad() {
    this.classString = `${this.showNumber ? 'five-stars--with-number ' : ''}${this.size ? 'five-stars--is-' + this.size : ''}`;
    this.starSize = (this.size === "small") ? 15 : (this.size === "medium" ? 20 : 30);
  }
  render() {
    const containerStyles = {
      width: `${this.starSize * 5}px`,
      height: `${this.starSize}px`
    };
    const activeStarsStyles = {
      width: `${this.average >= 0 && this.average <= 10 ? `${this.average * 10}%` : (this.average >= 10 ? "100%" : "0")}`
    };
    const averageString = (this.average >= 0 && this.average <= 10) ? `${Math.floor(this.average * 10).toString()}%` : (this.average > 10 ? "100%" : "0%");
    return (h("div", { class: `five-stars ${this.classString}` },
      this.showNumber && h("span", { class: "five-stars__number" }, averageString),
      h("div", { class: "five-stars__container", style: containerStyles },
        h("div", { class: "five-stars__yellow", style: activeStarsStyles },
          h("wc-star", { size: this.starSize }),
          h("wc-star", { size: this.starSize }),
          h("wc-star", { size: this.starSize }),
          h("wc-star", { size: this.starSize }),
          h("wc-star", { size: this.starSize })),
        h("div", { class: "five-stars__white" },
          h("wc-star", { size: this.starSize, "is-active": false }),
          h("wc-star", { size: this.starSize, "is-active": false }),
          h("wc-star", { size: this.starSize, "is-active": false }),
          h("wc-star", { size: this.starSize, "is-active": false }),
          h("wc-star", { size: this.starSize, "is-active": false })))));
  }
  static get is() { return "wc-five-stars"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-five-stars.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-five-stars.css"]
  }; }
  static get properties() { return {
    "average": {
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
      "attribute": "average",
      "reflect": false
    },
    "showNumber": {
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
      "attribute": "show-number",
      "reflect": false
    },
    "size": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "\"small\" | \"medium\" | \"large\"",
        "resolved": "\"large\" | \"medium\" | \"small\"",
        "references": {}
      },
      "required": false,
      "optional": false,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "size",
      "reflect": false,
      "defaultValue": "\"medium\""
    }
  }; }
  static get states() { return {
    "starSize": {},
    "classString": {}
  }; }
}
