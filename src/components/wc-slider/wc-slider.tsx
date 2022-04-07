import { Component, Prop, State, Watch, h } from "@stencil/core"

// Models
import { PostTypes } from "../../models/post.interface"

// Constants
import { PATHS } from "../../constants/paths"

@Component({
    tag: "wc-slider",
    styleUrl: "wc-slider.scss",
    shadow: true
})

export class WC_Slider {
    // Props
    @Prop() postsString: string

    // State
    @State() posts: Array<PostTypes> = []
    @State() backdropBaseUrl:string = PATHS.backdropUrl
    @State() leftPosition: number = 0
    @State() innerWidth: number = 0
    @State() currentIndex: number = 0

    // Lifecycle
    componentWillLoad() {
        this.postsStringChanged()
        this.onResize()
    }

    // Watchers
    @Watch("postsString")
    postsStringChanged() {
        if ( this.postsString ) this.posts = JSON.parse(this.postsString)
    }

    // Methods
    onResize() {
        this.innerWidth = window.innerWidth || 0
        this.leftPosition = this.innerWidth * this.currentIndex
    }

    moveSlider(status: boolean):void {
        if (status) {
            (this.currentIndex === this.posts.length -1) ? this.currentIndex = 0 : this.currentIndex++
        } else {
            (this.currentIndex === 0) ? this.currentIndex = this.posts.length -1 : this.currentIndex--
        }
        
        this.leftPosition = this.innerWidth * this.currentIndex
    }

    render() {
        const itemsStyles = {
            left: `-${this.leftPosition}px`,
            width: this.posts?.length ? `${this.posts.length * this.innerWidth}px` : '0'
        }
        
        if ( !this.posts?.length ) return null
        return (
            <section class="posts-slider">
                <button class="posts-slider__arrow" onClick={() => this.moveSlider(false)}></button>
                <button class="posts-slider__arrow posts-slider__arrow--is-right" onClick={() => this.moveSlider(true)}></button>

                <div class="posts-slider__items" style={itemsStyles}>
                    {this.posts.map((post: PostTypes, index: number) => {
                        const styleBackgroundImage = {backgroundImage: `url(${this.backdropBaseUrl}${post.backdrop_path})`}
                        
                        return (
                            <article class={index === this.currentIndex ? "posts-slider__item posts-slider__item--is-active" : "posts-slider__item"}>
                                <div
                                    class="posts-slider__background"
                                    style={styleBackgroundImage}
                                ></div>

                                <div class="posts-slider__info">
                                    {post.media_type && <span class="posts-slider__type">{post.media_type === "tv" ? "TV Show" : post.media_type}</span>}
                                    <h2 class="posts-slider__title">{post.title || post.name}</h2>
                                    <p class="posts-slider__description">{post?.overview}</p>

                                    <wc-five-stars average={post.vote_average} size="medium"></wc-five-stars>
                                    <wc-button 
                                        is-text={true}
                                        text="Learn more →" 
                                        link={post.media_type === 'tv' ? 'tv-show/'+post.id : 'movie/'+post.id} 
                                    ></wc-button>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </section>
        )
    }
}