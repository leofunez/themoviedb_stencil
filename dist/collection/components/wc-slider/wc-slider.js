import { Component, Prop, State, Watch, h } from "@stencil/core";
// Constants
import { PATHS } from "../../constants/paths";
export class WC_Slider {
  constructor() {
    // State
    this.posts = [];
    this.backdropBaseUrl = PATHS.backdropUrl;
    this.leftPosition = 0;
    this.innerWidth = 0;
    this.currentIndex = 0;
  }
  // Lifecycle
  componentWillLoad() {
    this.postsStringChanged();
    this.onResize();
  }
  // Watchers
  postsStringChanged() {
    if (this.postsString)
      this.posts = JSON.parse(this.postsString);
  }
  // Methods
  onResize() {
    this.innerWidth = window.innerWidth || 0;
    this.leftPosition = this.innerWidth * this.currentIndex;
  }
  moveSlider(status) {
    if (status) {
      (this.currentIndex === this.posts.length - 1) ? this.currentIndex = 0 : this.currentIndex++;
    }
    else {
      (this.currentIndex === 0) ? this.currentIndex = this.posts.length - 1 : this.currentIndex--;
    }
    this.leftPosition = this.innerWidth * this.currentIndex;
  }
  render() {
    var _a, _b;
    const itemsStyles = {
      left: `-${this.leftPosition}px`,
      width: ((_a = this.posts) === null || _a === void 0 ? void 0 : _a.length) ? `${this.posts.length * this.innerWidth}px` : '0'
    };
    if (!((_b = this.posts) === null || _b === void 0 ? void 0 : _b.length))
      return null;
    return (h("section", { class: "posts-slider" },
      h("button", { class: "posts-slider__arrow", onClick: () => this.moveSlider(false) }),
      h("button", { class: "posts-slider__arrow posts-slider__arrow--is-right", onClick: () => this.moveSlider(true) }),
      h("div", { class: "posts-slider__items", style: itemsStyles }, this.posts.map((post, index) => {
        const styleBackgroundImage = { backgroundImage: `url(${this.backdropBaseUrl}${post.backdrop_path})` };
        return (h("article", { class: index === this.currentIndex ? "posts-slider__item posts-slider__item--is-active" : "posts-slider__item" },
          h("div", { class: "posts-slider__background", style: styleBackgroundImage }),
          h("div", { class: "posts-slider__info" },
            post.media_type && h("span", { class: "posts-slider__type" }, post.media_type === "tv" ? "TV Show" : post.media_type),
            h("h2", { class: "posts-slider__title" },
              post.title,
              post.name),
            h("p", { class: "posts-slider__description" }, post === null || post === void 0 ? void 0 : post.overview),
            h("wc-five-stars", { average: post.vote_average, size: "medium" }),
            h("wc-button", { "is-text": true, text: "Learn more \u2192", link: post.media_type === 'tv' ? 'tv-show/' + post.id : 'movie/' + post.id }))));
      }))));
  }
  static get is() { return "wc-slider"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-slider.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-slider.css"]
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
      "reflect": false
    }
  }; }
  static get states() { return {
    "posts": {},
    "backdropBaseUrl": {},
    "leftPosition": {},
    "innerWidth": {},
    "currentIndex": {}
  }; }
  static get watchers() { return [{
      "propName": "postsString",
      "methodName": "postsStringChanged"
    }]; }
}
