'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-bcb38ba1.js');
const paths = require('./paths-540218ae.js');
const dateFormat = require('./date-format-da531dbd.js');
const storagePost = require('./storage-post-d4c35f30.js');

const wcTopDetailCss = "@import url(\"https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap\"); html{line-height:1.15;-webkit-text-size-adjust:100%;}body{margin:0}main{display:block}h1{font-size:2em;margin:0.67em 0}hr{box-sizing:content-box;height:0;overflow:visible;}pre{font-family:monospace, monospace;font-size:1em;}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted;}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace, monospace;font-size:1em;}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-0.25em}sup{top:-0.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0;}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted ButtonText}fieldset{padding:0.35em 0.75em 0.625em}legend{box-sizing:border-box;color:inherit;display:table;max-width:100%;padding:0;white-space:normal;}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0;}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px;}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit;}details{display:block}summary{display:list-item}template{display:none}[hidden]{display:none}*{font-family:Roboto, -apple-system, BlinkMacSystemFont, Segoe UI, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;color:#FFFFFF;box-sizing:border-box}*:focus,*:active{outline:0}a{text-decoration:none}.wrapper{width:min(100%, 1320px);margin-inline:auto;padding:0 20px;position:relative}.input{background-color:#010215;border:0;border-radius:25px;padding:15px 30px;color:#FFFFFF;position:relative}.input--is-white{background-color:#FFFFFF;color:#010215}.main-menu{margin:0;padding:0}.main-menu__list{display:flex;align-items:center;justify-content:center;padding:0;margin:0}.main-menu__item{list-style:none;position:relative}.main-menu__item:after{content:\"\";display:none;height:2px;width:2px;position:absolute;background-color:#FF004D;left:calc(50% - 1px);bottom:5px;border-radius:50%}.main-menu__item.active:after{display:block}.main-menu__item:first-of-type{display:none}@media screen and (min-width: 580px){.main-menu__item:first-of-type{display:block}}.main-menu__link{font-size:12px;padding:15px 10px;cursor:pointer;display:block;text-decoration:none;font-weight:600;text-transform:uppercase;color:#FFFFFF}@media screen and (min-width: 1280px){.main-menu__link{font-size:14px;padding:15px}}.top-detail{background-repeat:no-repeat;background-position:center;background-size:cover;position:relative;padding:200px 0 100px;max-width:initial}.top-detail__content{height:100%;position:relative;padding:200px 0}.top-detail:before,.top-detail:after{content:\"\";position:absolute;width:100%;height:100%;left:0;top:0}.top-detail:before{background-color:#010215A1;background-image:linear-gradient(to bottom, #0205C48F, #FF004DCF);z-index:1;opacity:0.6}.top-detail:after{background-image:linear-gradient(to top, #010215 10%, transparent);z-index:1;height:50%;top:auto;bottom:0}.top-detail__background{position:absolute;width:100%;height:100%;background-repeat:no-repeat;background-size:cover;background-position:center;background-attachment:fixed;top:0;left:0;opacity:0.6;object-fit:cover}.top-detail__info{z-index:2;position:relative;width:min(100%, 980px);margin-inline:auto;display:flex;flex-direction:column}.top-detail__header,.top-detail__footer,.top-detail__play-trailer{display:flex;align-items:center;margin-bottom:10px}.top-detail__footer{margin:40px 0 0 0}.top-detail__footer wc-like{width:32px;height:32px}.top-detail__play-trailer{margin:0}.top-detail__type{color:#FFFFFF;background-color:#FF004D;width:max-content;padding:5px 10px;border-radius:5px;text-transform:uppercase;font-weight:600;font-size:12px;margin:0 15px 4px 0}.top-detail__title{margin:15px 0 10px;font-size:40px}.top-detail__tagline{font-size:22px;font-weight:600;margin:0 0 20px}.top-detail__overview{font-size:16px;line-height:1.4;margin:0 0 20px}.top-detail__divider{margin:0 10px}@media screen and (min-width: 580px){.top-detail{padding-bottom:150px}.top-detail__title{font-size:50px}}@media screen and (min-width: 1280px){.top-detail{padding-bottom:200px}.top-detail__title{font-size:60px}}";

const WC_TopDetail = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    // State
    this.backdropBaseUrl = paths.PATHS.backdropUrl;
    this.releaseDate = "";
    this.isFavorite = false;
    this.openVideoOverlay = false;
  }
  // Lifecycles
  componentWillLoad() {
    this.releaseDate = `Release date ‣ ${dateFormat.dateFormat(this.date)}`;
    // window.addEventListener("keyup", ({keyCode}: {keyCode: number}) => {
    //     if (keyCode === 27) this.closeVideo()
    // })
    this.checkStorageFavorite();
  }
  // Methods
  likePostHandler() {
    this.isFavorite = !this.isFavorite;
    storagePost.storagePost(this.type, this.postId);
  }
  checkStorageFavorite() {
    const postId = typeof this.postId === "string" ? parseInt(this.postId) : this.postId;
    this.isFavorite = storagePost.checkStoragePost(this.type, postId);
  }
  openVideo() {
    this.openVideoOverlay = true;
  }
  // closeVideo(): void {
  //     this.openVideoOverlay = false
  //     window.removeEventListener("keyup", () => {})
  // }
  render() {
    return (index.h("section", { class: "top-detail" }, index.h("img", { class: "top-detail__background", src: this.backdropBaseUrl + this.backdrop, alt: this.headline }), index.h("div", { class: "wrapper" }, index.h("div", { class: "top-detail__info" }, index.h("div", { class: "top-detail__header" }, index.h("div", { class: "top-detail__type" }, this.type), index.h("wc-five-stars", { average: this.average, size: "large" })), index.h("h1", { class: "top-detail__title" }, this.headline), index.h("h2", { class: "top-detail__tagline" }, this.tagline), index.h("p", { class: "top-detail__overview" }, this.overview), index.h("time", null, this.releaseDate), index.h("div", { class: "top-detail__footer" }, index.h("wc-like", { isActive: this.isFavorite }), this.videoSource.length > 0 && (index.h("div", { class: "top-detail__play-trailer" }, index.h("span", { class: "top-detail__divider" }, "\u30FB"), index.h("wc-play-trailer", { text: "Play Trailer", onClick: () => this.openVideo() })))))), index.h("wc-video-overlay", { "video-source": this.videoSource, "is-active": this.openVideoOverlay })));
  }
};
WC_TopDetail.style = wcTopDetailCss;

exports.wc_top_detail = WC_TopDetail;
