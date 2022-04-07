import { Component, Prop, h, State } from "@stencil/core";
export class WC_SearchInput {
  constructor() {
    this.isOnMenu = true;
  }
  componentWillLoad() {
    const searchParams = new URLSearchParams(window.location.search);
    this.searchValue = searchParams.get("query") || "";
  }
  handleChange(e) {
    this.searchValue = e.target.value;
  }
  handleSubmit(e) {
    e.preventDefault();
    console.clear();
    console.log(this.searchValue);
    window.location.href = `/search?query=${this.searchValue}`;
  }
  render() {
    return (h("form", { onSubmit: (e) => this.handleSubmit(e) },
      h("div", { class: this.isOnMenu ? 'search-input search-input--is-on-menu' : 'search-input' },
        h("button", { class: "search-input__submit", type: "submit" }),
        h("input", { type: "search", class: "search-input__input input input--is-white", placeholder: "Search for a movie, tv show or person...", onInput: (e) => this.handleChange(e), value: this.searchValue }))));
  }
  static get is() { return "wc-search-input"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() { return {
    "$": ["wc-search-input.scss"]
  }; }
  static get styleUrls() { return {
    "$": ["wc-search-input.css"]
  }; }
  static get properties() { return {
    "isOnMenu": {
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
      "attribute": "is-on-menu",
      "reflect": false,
      "defaultValue": "true"
    }
  }; }
  static get states() { return {
    "searchValue": {}
  }; }
}
