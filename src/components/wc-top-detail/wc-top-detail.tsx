import { Component, Prop, State, Listen, h } from "@stencil/core"

// Constants
import { PATHS } from "../../constants/paths"

// Utils
import dateFormat from "../../utils/date-format"
import { checkStoragePost, storagePost } from "../../utils/storage-post"

@Component({
    tag: "wc-top-detail",
    styleUrl: "wc-top-detail.scss",
    shadow: true
})
export class WC_TopDetail {
    // Props
    @Prop() postId: number
    @Prop() backdrop: string
    @Prop() headline: string
    @Prop() tagline: string
    @Prop() overview: string
    @Prop() date: string
    @Prop() categories: string
    @Prop() average:number
    @Prop() type: "movie" | "tv-show"
    @Prop() videoSource: string

    // State
    @State() backdropBaseUrl: string = PATHS.backdropUrl
    @State() releaseDate: string = ""
    @State() isFavorite: boolean = false
    @State() openVideoOverlay: boolean = false

    // Lifecycles
    componentWillLoad() {
        this.releaseDate = `Release date ‣ ${dateFormat(this.date)}`

        // window.addEventListener("keyup", ({keyCode}: {keyCode: number}) => {
        //     if (keyCode === 27) this.closeVideo()
        // })

        this.checkStorageFavorite()
    }

    // Methods
    @Listen("toggleLikeClick", { target: "body" })
    likePostHandler(): void {
        this.isFavorite = !this.isFavorite
        storagePost(this.type, this.postId)
    }

    checkStorageFavorite(): void {
        const postId = typeof this.postId === "string" ? parseInt(this.postId) : this.postId
        this.isFavorite = checkStoragePost(this.type, postId)
    }

    openVideo(): void {
        this.openVideoOverlay = true
    }

    // closeVideo(): void {
    //     this.openVideoOverlay = false
        
    //     window.removeEventListener("keyup", () => {})
    // }

    render() {
        return (
            <section class="top-detail">
                <img class="top-detail__background" src={this.backdropBaseUrl + this.backdrop} alt={this.headline} />
                
                <div class="wrapper">
                    <div class="top-detail__info">
                        <div class="top-detail__header">
                            <div class="top-detail__type">{this.type}</div>
                            <wc-five-stars average={this.average} size="large"></wc-five-stars>
                        </div>
                        
                        <h1 class="top-detail__title">{this.headline}</h1>
                        <h2 class="top-detail__tagline">{this.tagline}</h2>
                        <p class="top-detail__overview">{this.overview}</p>
                        <time>{this.releaseDate}</time>

                        <div class="top-detail__footer">
                            <wc-like isActive={this.isFavorite}></wc-like>

                            {this.videoSource.length > 0 && (
                                <div class="top-detail__play-trailer">
                                    <span class="top-detail__divider">・</span>
                                    <wc-play-trailer text="Play Trailer" onClick={() => this.openVideo()}></wc-play-trailer>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <wc-video-overlay video-source={this.videoSource} is-active={this.openVideoOverlay}></wc-video-overlay>
            </section>
        )
    }
}