import { Component, Prop, State, Watch, Event, EventEmitter, Listen, h } from "@stencil/core"

// Models
import { PostTypes } from "../../models/post.interface"

// Utils
import { storagePost, checkStoragePost } from "../../utils/storage-post"
import dateFormat from "../../utils/date-format"

@Component({
    tag: "wc-post-card",
    styleUrl: "wc-post-card.scss",
    shadow: true
})
export class WC_PostCard {
    // Props
    @Prop() postId: number
    @Prop() dataString: string = ""
    @Prop() postType: "movie" | "tv-show" | "person"
    @Prop() isFeatured?: boolean = false
    @Prop() size?: "mini-card" | "small" | "medium" | "large" = "medium"

    // State
    @State() isFavorite: boolean = false
    @State() data: PostTypes
    @State() date: string
    @State() knowFor: string

    // Lifecycle
    componentWillLoad() {
        this.dataStringPropChanged()
        this.updateIsFavoriteState()

        const knowForString = this.data.known_for?.map((item: PostTypes) => item.title || item.name).join(", ") || `${this.data.character}`
        this.knowFor = this.postType === "person" ? knowForString : ""
    }

    componentDidLoad() {
        this.updateIsFavoriteState()
    }

    componentDidUpdate() {
        this.updateIsFavoriteState()
    }

    // Methods
    @Watch("dataString")
    dataStringPropChanged(): void {
        if ( this.dataString ) {
            this.data = JSON.parse(this.dataString)
            this.date = dateFormat(this.data.release_date || this.data.first_air_date)
        }
    }

    @Listen("toggleLikeClick")
    likePostHandler(): void {
        this.isFavorite = !this.isFavorite
        storagePost(this.postType, this.postId)
    }
    
    @Event({
        eventName: "togglePostCardClick",
        bubbles: true, 
        composed: true, 
        cancelable: true 
    }) togglePostCardClick: EventEmitter<any>
    onPostClickHandler(): void {
        const params = {
            postId: this.postId,
            postFavoriteState: this.isFavorite,
            postType: this.postType
        }
        this.togglePostCardClick.emit(params)
    }

    updateIsFavoriteState(): void {
        this.isFavorite = checkStoragePost(this.postType, this.postId)
    }

    render() {
        const likeSizeStyle = {
            "mini-card": 30,
            "small": 32,
            "medium": 40,
            "large": 46
        }

        const likePaddingStyle: string = (this.size === "mini-card") ? "5px" : "10px 10px 7px 7px"

        if (!this.data) return null
        return (
            <article 
                class={this.size ? `post-card post-card--is-${this.size}` : "post-card"}
                onClick={this.onPostClickHandler.bind(this)}
            >
                <wc-like
                    size={likeSizeStyle[this.size]}
                    padding-style={likePaddingStyle}
                    isActive={this.isFavorite}
                    isAbsolute={true}
                >
                </wc-like>
                <a class="post-card__content" href={`/${this.postType}/${this.postId}`}>
                    <figure class="post-card__thumbnail">
                        <img
                            class="post-card__img" 
                            src={`https://image.tmdb.org/t/p/w500/${this.data.poster_path || this.data.profile_path}`}
                            alt={this.data.title}
                        />
                    </figure>

                    <div class="post-card__info">
                        {this.size !== "mini-card" && this.postType !== "person" && (
                            <wc-average percentage={this.data.vote_average}></wc-average>
                        )}

                        {this.postType !== "person" && (
                            <wc-five-stars
                                average={this.data.vote_average}
                                size={this.size === "mini-card" ? "small" : this.size}
                                showNumber={this.size === "mini-card"}
                            ></wc-five-stars>
                        )}

                        {this.postType !== "person" && <time class="post-card__date">{this.date}</time>}
                        
                        <h2 class={this.isFeatured ? "post-card__title post-card__title--is-featured" : "post-card__title"}>
                            {this.data.title || this.data.name}
                        </h2>
                        
                        {this.postType === "person" && (
                            <p class="post-card__description">{this.knowFor}</p>
                        )}
                        {this.isFeatured && (
                            <p class="post-card__description">{this.data.overview}</p>
                        )}
                    </div>
                </a>
            </article>
        )
    }
}