import { Component, Prop, State, Event, Watch, Listen, h } from "@stencil/core";
// Utils
import { getPostsOnStorage } from "../../utils/storage-post";
export class WC_PostsGrid {
  constructor() {
    // Props
    this.postsString = "[]";
    this.type = "movie";
    this.size = "large";
    this.refreshPosts = false;
    // State
    this.posts = [];
  }
  // Lifecycle
  componentWillLoad() {
    this.postsStringChanged();
  }
  // Methods
  postsStringChanged() {
    if (this.postsString) {
      const { posts = [] } = JSON.parse(this.postsString);
      this.posts = this.size === "featured" ? [...posts.slice(0, 11)] : [...posts];
    }
  }
  likePostHandler(event) {
    const { detail } = event;
    if (this.refreshPosts) {
      this.updateFavPostsGrid(detail);
      this.onPostsInLocalStorage();
    }
  }
  onPostsInLocalStorage() {
    const ammount = getPostsOnStorage();
    this.postsInLocalStorage.emit(ammount);
  }
  updateFavPostsGrid(params) {
    const { postId } = params;
    let newPosts = this.posts.filter((post) => {
      return post.id !== ((typeof post.id === "string") ? postId.toString() : postId);
    });
    this.posts = [];
    this.posts = newPosts;
  }
  render() {
    var _a;
    if (!((_a = this.posts) === null || _a === void 0 ? void 0 : _a.length))
      return null;
    return (h("section", { class: `list-posts list-posts--is-${this.size}` }, this.posts.map((post, index) => {
      return (h("wc-post-card", { "post-id": parseInt(post.id), "post-type": this.type, "data-string": JSON.stringify(post), "is-featured": (this.size === "featured" && index === 0) ? true : false, size: (this.size === "featured" && index === 0) ? "large" : "medium" }));
    })));
  }
  static get is() { return "wc-posts-grid"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-posts-grid.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-posts-grid.css"]
  }; }
  static get properties() { return {
    "postsString": {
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
      "attribute": "posts-string",
      "reflect": false,
      "defaultValue": "\"[]\""
    },
    "type": {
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
      "attribute": "type",
      "reflect": false,
      "defaultValue": "\"movie\""
    },
    "size": {
      "type": "string",
      "mutable": false,
      "complexType": {
        "original": "\"small\" | \"large\" | \"featured\"",
        "resolved": "\"featured\" | \"large\" | \"small\"",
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
      "defaultValue": "\"large\""
    },
    "refreshPosts": {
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
      "attribute": "refresh-posts",
      "reflect": false,
      "defaultValue": "false"
    }
  }; }
  static get states() { return {
    "posts": {}
  }; }
  static get events() { return [{
      "method": "postsInLocalStorage",
      "name": "postsInLocalStorage",
      "bubbles": true,
      "cancelable": true,
      "composed": true,
      "docs": {
        "tags": [],
        "text": ""
      },
      "complexType": {
        "original": "object",
        "resolved": "object",
        "references": {}
      }
    }]; }
  static get watchers() { return [{
      "propName": "postsString",
      "methodName": "postsStringChanged"
    }]; }
  static get listeners() { return [{
      "name": "togglePostCardClick",
      "method": "likePostHandler",
      "target": "body",
      "capture": false,
      "passive": false
    }]; }
}
