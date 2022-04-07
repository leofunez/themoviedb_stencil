import { Component, h, State } from "@stencil/core";
export class WC_Header {
  constructor() {
    this.menuItems = [
      {
        text: "Home",
        link: "/",
        active: true
      },
      {
        text: "Movies",
        link: "/movies",
        active: false
      },
      {
        text: "TV Shows",
        link: "/tv-shows",
        active: false
      },
      {
        text: "People",
        link: "/people",
        active: false
      },
      {
        text: "Favorites",
        link: "/favorites",
        active: false
      }
    ];
  }
  render() {
    return (h("header", { class: "main-header" },
      h("div", { class: "wrapper" },
        h("wc-logo", null),
        h("nav", { class: "main-menu" },
          h("ul", { class: "main-menu__list" }, this.menuItems.map((item) => (h("li", { class: "main-menu__item" },
            h("a", { class: "main-menu__link", href: item.link }, item.text)))))),
        h("wc-search-input", null))));
  }
  static get is() { return "wc-header"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-header.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-header.css"]
  }; }
  static get states() { return {
    "menuItems": {}
  }; }
}
