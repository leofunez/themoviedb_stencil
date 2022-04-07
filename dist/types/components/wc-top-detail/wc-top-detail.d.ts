export declare class WC_TopDetail {
  postId: number;
  backdrop: string;
  headline: string;
  tagline: string;
  overview: string;
  date: string;
  categories: string;
  average: number;
  type: "movie" | "tv-show";
  videoSource: string;
  backdropBaseUrl: string;
  releaseDate: string;
  isFavorite: boolean;
  openVideoOverlay: boolean;
  componentWillLoad(): void;
  likePostHandler(): void;
  checkStorageFavorite(): void;
  openVideo(): void;
  render(): any;
}
