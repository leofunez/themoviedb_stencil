import { Component, Prop, State, h, Watch, Event } from "@stencil/core";
// Constants
import { COLORS } from "../../constants/colors.constant";
export class WC_Like {
  constructor() {
    this.fillColor = COLORS.RED;
    this.strokeColor = COLORS.DARKEST;
    this.strokeWidth = 2;
    this.isActive = false;
    this.size = 28;
    this.deactivatedColor = COLORS.WHITE;
    this.isActiveState = false;
  }
  componentWillLoad() {
    this.isActiveState = this.isActive;
  }
  onClickHandler() {
    this.isActiveState = !this.isActiveState;
    this.toggleLikeClick.emit(this.isActiveState);
  }
  isActivePropHandler() {
    this.isActiveState = this.isActive;
  }
  render() {
    const positionString = this.isAbsolute ? "like--is-absolute" : "";
    const activeString = this.isActive ? "like--is-active" : "";
    return (h("button", { onClick: this.onClickHandler.bind(this), class: `like ${positionString} ${activeString}`, style: {
        width: `${this.size.toString()}px`,
        height: `${(this.size + 2).toString()}px`,
        padding: this.paddingStyle || ""
      } },
      h("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", fill: "none" },
        h("path", { d: "M15.1853 4.42391L16 5.5684L16.8147 4.42391C18.2732 2.37498 20.5057 1 23.113 1C27.4628 1 31 4.54341 31 8.891V9.25078L16.0076 26.4772L1 9.2505V8.891C1 4.54341 4.53716 1 8.887 1C11.4943 1 13.7268 2.37498 15.1853 4.42391Z", fill: this.isActiveState ? this.fillColor : 'transparent', stroke: this.isActiveState ? this.fillColor : this.deactivatedColor, "stroke-width": this.strokeWidth }))));
  }
  static get is() { return "wc-like"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-like.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-like.css"]
  }; }
  static get properties() { return {
    "fillColor": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "string",
        "resolved": "string",
        "references": {}
      },
      "required": false,
      "optional": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "fill-color",
      "reflect": false,
      "defaultValue": "COLORS.RED"
    },
    "strokeColor": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "string",
        "resolved": "string",
        "references": {}
      },
      "required": false,
      "optional": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "stroke-color",
      "reflect": false,
      "defaultValue": "COLORS.DARKEST"
    },
    "strokeWidth": {
      "type": "number",
      "mutable": false,
      "complexType": {
        "original": "number",
        "resolved": "number",
        "references": {}
      },
      "required": false,
      "optional": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "stroke-width",
      "reflect": false,
      "defaultValue": "2"
    },
    "isActive": {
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
      "attribute": "is-active",
      "reflect": false,
      "defaultValue": "false"
    },
    "size": {
      "type": "number",
      "mutable": false,
      "complexType": {
        "original": "number",
        "resolved": "number",
        "references": {}
      },
      "required": false,
      "optional": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "size",
      "reflect": false,
      "defaultValue": "28"
    },
    "paddingStyle": {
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
      "attribute": "padding-style",
      "reflect": false
    },
    "isAbsolute": {
      "type": "boolean",
      "mutable": false,
      "complexType": {
        "original": "boolean",
        "resolved": "boolean",
        "references": {}
      },
      "required": false,
      "optional": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "is-absolute",
      "reflect": false
    }
  }; }
  static get states() { return {
    "deactivatedColor": {},
    "isActiveState": {}
  }; }
  static get events() { return [{
      "method": "toggleLikeClick",
      "name": "toggleLikeClick",
      "bubbles": true,
      "cancelable": true,
      "composed": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "complexType": {
        "original": "boolean",
        "resolved": "boolean",
        "references": {}
      }
    }]; }
  static get watchers() { return [{
      "propName": "isActive",
      "methodName": "isActivePropHandler"
    }]; }
}
