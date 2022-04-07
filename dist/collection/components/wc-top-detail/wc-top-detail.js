import { Component, Prop, State, Listen, h } from "@stencil/core";
// Constants
import { PATHS } from "../../constants/paths";
// Utils
import dateFormat from "../../utils/date-format";
import { checkStoragePost, storagePost } from "../../utils/storage-post";
export class WC_TopDetail {
  constructor() {
    // State
    this.backdropBaseUrl = PATHS.backdropUrl;
    this.releaseDate = "";
    this.isFavorite = false;
    this.openVideoOverlay = false;
  }
  // Lifecycles
  componentWillLoad() {
    this.releaseDate = `Release date ‣ ${dateFormat(this.date)}`;
    // window.addEventListener("keyup", ({keyCode}: {keyCode: number}) => {
    //     if (keyCode === 27) this.closeVideo()
    // })
    this.checkStorageFavorite();
  }
  // Methods
  likePostHandler() {
    this.isFavorite = !this.isFavorite;
    storagePost(this.type, this.postId);
  }
  checkStorageFavorite() {
    const postId = typeof this.postId === "string" ? parseInt(this.postId) : this.postId;
    this.isFavorite = checkStoragePost(this.type, postId);
  }
  openVideo() {
    this.openVideoOverlay = true;
  }
  // closeVideo(): void {
  //     this.openVideoOverlay = false
  //     window.removeEventListener("keyup", () => {})
  // }
  render() {
    return (h("section", { class: "top-detail" },
      h("img", { class: "top-detail__background", src: this.backdropBaseUrl + this.backdrop, alt: this.headline }),
      h("div", { class: "wrapper" },
        h("div", { class: "top-detail__info" },
          h("div", { class: "top-detail__header" },
            h("div", { class: "top-detail__type" }, this.type),
            h("wc-five-stars", { average: this.average, size: "large" })),
          h("h1", { class: "top-detail__title" }, this.headline),
          h("h2", { class: "top-detail__tagline" }, this.tagline),
          h("p", { class: "top-detail__overview" }, this.overview),
          h("time", null, this.releaseDate),
          h("div", { class: "top-detail__footer" },
            h("wc-like", { isActive: this.isFavorite }),
            this.videoSource.length > 0 && (h("div", { class: "top-detail__play-trailer" },
              h("span", { class: "top-detail__divider" }, "\u30FB"),
              h("wc-play-trailer", { text: "Play Trailer", onClick: () => this.openVideo() })))))),
      h("wc-video-overlay", { "video-source": this.videoSource, "is-active": this.openVideoOverlay })));
  }
  static get is() { return "wc-top-detail"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-top-detail.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-top-detail.css"]
  }; }
  static get properties() { return {
    "postId": {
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
      "attribute": "post-id",
      "reflect": false
    },
    "backdrop": {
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
      "attribute": "backdrop",
      "reflect": false
    },
    "headline": {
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
      "attribute": "headline",
      "reflect": false
    },
    "tagline": {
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
      "attribute": "tagline",
      "reflect": false
    },
    "overview": {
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
      "attribute": "overview",
      "reflect": false
    },
    "date": {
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
      "attribute": "date",
      "reflect": false
    },
    "categories": {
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
      "attribute": "categories",
      "reflect": false
    },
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
    "type": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "\"movie\" | \"tv-show\"",
        "resolved": "\"movie\" | \"tv-show\"",
        "references": {}
      },
      "required": false,
      "optional": false,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "type",
      "reflect": false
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
      "reflect": false
    }
  }; }
  static get states() { return {
    "backdropBaseUrl": {},
    "releaseDate": {},
    "isFavorite": {},
    "openVideoOverlay": {}
  }; }
  static get listeners() { return [{
      "name": "toggleLikeClick",
      "method": "likePostHandler",
      "target": "body",
      "capture": false,
      "passive": false
    }]; }
}
