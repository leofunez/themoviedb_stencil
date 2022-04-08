import { Component, Prop, State, Watch, Event, Listen, h } from "@stencil/core";
// Utils
import { storagePost, checkStoragePost } from "../../utils/storage-post";
import dateFormat from "../../utils/date-format";
export class WC_PostCard {
  constructor() {
    this.dataString = "";
    this.isFeatured = false;
    this.size = "medium";
    // State
    this.isFavorite = false;
  }
  // Lifecycle
  componentWillLoad() {
    var _a;
    this.dataStringPropChanged();
    this.updateIsFavoriteState();
    const knowForString = ((_a = this.data.known_for) === null || _a === void 0 ? void 0 : _a.map((item) => item.title || item.name).join(", ")) || `${this.data.character}`;
    this.knowFor = this.postType === "person" ? knowForString : "";
  }
  componentDidLoad() {
    this.updateIsFavoriteState();
  }
  componentDidUpdate() {
    this.updateIsFavoriteState();
  }
  // Methods
  dataStringPropChanged() {
    if (this.dataString) {
      this.data = JSON.parse(this.dataString);
      this.date = dateFormat(this.data.release_date || this.data.first_air_date);
    }
  }
  likePostHandler() {
    this.isFavorite = !this.isFavorite;
    storagePost(this.postType, this.postId);
  }
  onPostClickHandler() {
    const params = {
      postId: this.postId,
      postFavoriteState: this.isFavorite,
      postType: this.postType
    };
    this.togglePostCardClick.emit(params);
  }
  updateIsFavoriteState() {
    this.isFavorite = checkStoragePost(this.postType, this.postId);
  }
  render() {
    const likeSizeStyle = {
      "mini-card": 30,
      "small": 32,
      "medium": 40,
      "large": 46
    };
    const likePaddingStyle = (this.size === "mini-card") ? "5px" : "10px 10px 7px 7px";
    if (!this.data)
      return null;
    return (h("article", { class: this.size ? `post-card post-card--is-${this.size}` : "post-card", onClick: this.onPostClickHandler.bind(this) },
      h("wc-like", { size: likeSizeStyle[this.size], "padding-style": likePaddingStyle, isActive: this.isFavorite, isAbsolute: true }),
      h("a", { class: "post-card__content", href: `/${this.postType}/${this.postId}` },
        h("figure", { class: "post-card__thumbnail" },
          h("img", { class: "post-card__img", src: `https://image.tmdb.org/t/p/w500/${this.data.poster_path || this.data.profile_path}`, alt: this.data.title })),
        h("div", { class: "post-card__info" },
          this.size !== "mini-card" && this.postType !== "person" && (h("wc-average", { percentage: this.data.vote_average })),
          this.postType !== "person" && (h("wc-five-stars", { average: this.data.vote_average, size: this.size === "mini-card" ? "small" : this.size, showNumber: this.size === "mini-card" })),
          this.postType !== "person" && h("time", { class: "post-card__date" }, this.date),
          h("h2", { class: this.isFeatured ? "post-card__title post-card__title--is-featured" : "post-card__title" }, this.data.title || this.data.name),
          this.postType === "person" && (h("p", { class: "post-card__description" }, this.knowFor)),
          this.isFeatured && (h("p", { class: "post-card__description" }, this.data.overview))))));
  }
  static get is() { return "wc-post-card"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-post-card.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-post-card.css"]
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
    "dataString": {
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
      "attribute": "data-string",
      "reflect": false,
      "defaultValue": "\"\""
    },
    "postType": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "\"movie\" | \"tv-show\" | \"person\"",
        "resolved": "\"movie\" | \"person\" | \"tv-show\"",
        "references": {}
      },
      "required": false,
      "optional": false,
      "docs": {
        "tags": [],
        "text": ""
      },
      "attribute": "post-type",
      "reflect": false
    },
    "isFeatured": {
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
      "attribute": "is-featured",
      "reflect": false,
      "defaultValue": "false"
    },
    "size": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "\"mini-card\" | \"small\" | \"medium\" | \"large\"",
        "resolved": "\"large\" | \"medium\" | \"mini-card\" | \"small\"",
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
      "defaultValue": "\"medium\""
    }
  }; }
  static get states() { return {
    "isFavorite": {},
    "data": {},
    "date": {},
    "knowFor": {}
  }; }
  static get events() { return [{
      "method": "togglePostCardClick",
      "name": "togglePostCardClick",
      "bubbles": true,
      "cancelable": true,
      "composed": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "complexType": {
        "original": "any",
        "resolved": "any",
        "references": {}
      }
    }]; }
  static get watchers() { return [{
      "propName": "dataString",
      "methodName": "dataStringPropChanged"
    }]; }
  static get listeners() { return [{
      "name": "toggleLikeClick",
      "method": "likePostHandler",
      "target": undefined,
      "capture": false,
      "passive": false
    }]; }
}
