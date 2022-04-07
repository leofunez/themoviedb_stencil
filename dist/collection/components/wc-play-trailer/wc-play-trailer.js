import { Component, Prop, Event, h } from "@stencil/core";
export class WC_PlayTrailer {
  constructor() {
    this.text = "Play Trailer";
  }
  openVideoHandler() {
    this.openVideoOverlay.emit(true);
  }
  // @Listen("closeVideoOverlay", { target: "body" })
  // closeVideoOverlayHandler(): void {
  //     this.openVideoOverlay.emit(false)
  // }
  render() {
    return (h("button", { class: "play-trailer", onClick: () => this.openVideoHandler() }, this.text));
  }
  static get is() { return "wc-play-trailer"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-play-trailer.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-play-trailer.css"]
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
      "reflect": false,
      "defaultValue": "\"Play Trailer\""
    }
  }; }
  static get events() { return [{
      "method": "openVideoOverlay",
      "name": "openVideoOverlay",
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
}
