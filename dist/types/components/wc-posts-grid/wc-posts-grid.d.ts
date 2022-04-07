import { EventEmitter } from "../../stencil-public-runtime";
import { PostTypes } from "../../models/post.interface";
export declare class WC_PostsGrid {
  postsString: string;
  type: string;
  size: "small" | "large" | "featured";
  refreshPosts: boolean;
  posts: Array<PostTypes>;
  componentWillLoad(): void;
  postsStringChanged(): void;
  likePostHandler(event: CustomEvent<any>): void;
  postsInLocalStorage: EventEmitter<object>;
  onPostsInLocalStorage(): void;
  updateFavPostsGrid(params: any): void;
  render(): any;
}
