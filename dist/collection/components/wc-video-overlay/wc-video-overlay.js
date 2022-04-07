import { Component, Prop, h, State, Event, Listen } from "@stencil/core";
export class WC_VideoOverlay {
  constructor() {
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
    return (this.isOpen && this.videoSource && (h("div", { class: "video-overlay" },
      h("div", { class: "video-overlay__content" },
        h("button", { class: "video-overlay__close", onClick: this.closeVideoHandler.bind(this) },
          "Close ",
          h("i", { class: "video-overlay__close-icon" }, "\u2715")),
        h("iframe", { class: "video-overlay__iframe", width: "100%", height: "100%", src: this.videoSource, frameborder: "0", allowfullScreen: true })))));
  }
  static get is() { return "wc-video-overlay"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-video-overlay.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-video-overlay.css"]
  }; }
  static get properties() { return {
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
    "videoSource": {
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
      "attribute": "video-source",
      "reflect": false,
      "defaultValue": "\"\""
    }
  }; }
  static get states() { return {
    "isOpen": {}
  }; }
  static get events() { return [{
      "method": "closeVideoOverlay",
      "name": "closeVideoOverlay",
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
  static get listeners() { return [{
      "name": "openVideoOverlay",
      "method": "openVideoOverlayHandler",
      "target": "body",
      "capture": false,
      "passive": false
    }]; }
}
