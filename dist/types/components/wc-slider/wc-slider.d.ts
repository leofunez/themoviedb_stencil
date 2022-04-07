import { PostTypes } from "../../models/post.interface";
export declare class WC_Slider {
  postsString: string;
  posts: Array<PostTypes>;
  backdropBaseUrl: string;
  leftPosition: number;
  innerWidth: number;
  currentIndex: number;
  componentWillLoad(): void;
  postsStringChanged(): void;
  onResize(): void;
  moveSlider(status: boolean): void;
  render(): any;
}
