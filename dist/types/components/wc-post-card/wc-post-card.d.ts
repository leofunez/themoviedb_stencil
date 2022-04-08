import { EventEmitter } from "../../stencil-public-runtime";
import { PostTypes } from "../../models/post.interface";
export declare class WC_PostCard {
  postId: number;
  dataString: string;
  postType: "movie" | "tv-show" | "person";
  isFeatured?: boolean;
  size?: "mini-card" | "small" | "medium" | "large";
  isFavorite: boolean;
  data: PostTypes;
  date: string;
  knowFor: string;
  componentWillLoad(): void;
  componentDidLoad(): void;
  componentDidUpdate(): void;
  dataStringPropChanged(): void;
  likePostHandler(): void;
  togglePostCardClick: EventEmitter<any>;
  onPostClickHandler(): void;
  updateIsFavoriteState(): void;
  render(): any;
}
