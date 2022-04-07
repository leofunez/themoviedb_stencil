import { Component, Prop, State, Event, EventEmitter, Watch, Listen, h } from "@stencil/core"

// Models
import { PostTypes } from "../../models/post.interface"

// Utils
import { getPostsOnStorage } from "../../utils/storage-post"

@Component({
    tag: "wc-posts-grid",
    styleUrl: "wc-posts-grid.scss",
    shadow: true
})
export class WC_PostsGrid {
    // Props
    @Prop() postsString: string = "[]"
    @Prop() type: string = "movie"
    @Prop() size: "small" | "large" | "featured" = "large"
    @Prop() refreshPosts: boolean = false

    // State
    @State() posts: Array<PostTypes> = []

    // Lifecycle
    componentWillLoad() {
        this.postsStringChanged()
    }

    // Methods
    @Watch("postsString")
    postsStringChanged(): void {
        if ( this.postsString ) {
            const { posts = [] } = JSON.parse(this.postsString)
            this.posts = this.size === "featured" ? [...posts.slice(0, 11)] : [...posts]
        }
    }

    @Listen("togglePostCardClick", { target: "body" })
    likePostHandler(event: CustomEvent<any>): void {
        const { detail } = event
        if (this.refreshPosts) {
            this.updateFavPostsGrid(detail)
            this.onPostsInLocalStorage()
        }
    }

    @Event({ bubbles: true, composed: true, cancelable: true }) postsInLocalStorage: EventEmitter<object>
    onPostsInLocalStorage(): void {
        const ammount = getPostsOnStorage()
        this.postsInLocalStorage.emit(ammount)
    }

    updateFavPostsGrid(params: any): void {
        const { postId } = params
        
        let newPosts = this.posts.filter((post: PostTypes) => {
            return post.id !== ((typeof post.id === "string") ? postId.toString() : postId)
        })
        this.posts = []
        this.posts = newPosts
    }

    render() {
        if (!this.posts?.length) return null
        return (
            <section class={`list-posts list-posts--is-${this.size}`}>
                {this.posts.map((post, index) => {
                    return (
                        <wc-post-card
                            post-id={parseInt(post.id)} 
                            post-type={this.type}
                            data-string={JSON.stringify(post)} 
                            is-featured={(this.size === "featured" && index === 0) ? true : false} 
                            size={(this.size === "featured" && index === 0) ? "large" : "medium"}
                        ></wc-post-card>
                    )
                })}
            </section>
        )
    }
}