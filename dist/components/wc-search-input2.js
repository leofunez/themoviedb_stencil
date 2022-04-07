import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';

const wcSearchInputCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.search-input{display:flex;justify-content:flex-end;position:relative;height:50px}.search-input__submit{position:absolute;height:36px;width:36px;background-color:transparent;right:14px;top:7px;z-index:1;opacity:0.4;cursor:pointer;transition:all 0.2s ease-in-out;border:0;padding:0}.search-input__submit:before,.search-input__submit:after{content:\"\";position:absolute}.search-input__submit:before{border-radius:50%;border:3px solid #010215;height:12px;width:12px;top:7px;right:4px}.search-input__submit:after{width:3px;height:8px;top:21px;right:20px;transform:rotate(40deg);background-color:#010215;border-radius:2px}.search-input__error{position:absolute;top:55px;right:0;color:#FF004D}.search-input .input{width:100%;padding-right:40px;position:absolute}.search-input--is-on-menu .search-input__submit{opacity:1;border-color:#FFFFFF}.search-input--is-on-menu .search-input__submit:before{border-color:#FFFFFF}.search-input--is-on-menu .search-input__submit:after{background-color:#FFFFFF}.search-input--is-on-menu .input{display:none;width:320px}@media screen and (min-width: 1280px){.search-input .search-input__submit{border-color:#010215;opacity:0.3}.search-input .search-input__submit:hover{opacity:0.4}.search-input .search-input__submit:before{border-color:#010215}.search-input .search-input__submit:after{background-color:#010215}.search-input .input{position:relative;display:block}}";

const WC_SearchInput = /*@__PURE__*/ proxyCustomElement(class extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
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
    return (h("form", { onSubmit: (e) => this.handleSubmit(e) }, h("div", { class: this.isOnMenu ? 'search-input search-input--is-on-menu' : 'search-input' }, h("button", { class: "search-input__submit", type: "submit" }), h("input", { type: "search", class: "search-input__input input input--is-white", placeholder: "Search for a movie, tv show or person...", onInput: (e) => this.handleChange(e), value: this.searchValue }))));
  }
  static get style() { return wcSearchInputCss; }
}, [1, "wc-search-input", {
    "isOnMenu": [4, "is-on-menu"],
    "searchValue": [32]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wc-search-input"];
  components.forEach(tagName => { switch (tagName) {
    case "wc-search-input":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WC_SearchInput);
      }
      break;
  } });
}

export { WC_SearchInput as W, defineCustomElement as d };
