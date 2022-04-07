import { EventEmitter } from "../../stencil-public-runtime";
export declare class WC_Like {
  fillColor?: string;
  strokeColor?: string;
  strokeWidth?: number;
  isActive: boolean;
  size?: number;
  paddingStyle: string;
  isAbsolute?: boolean;
  deactivatedColor: string;
  isActiveState: boolean;
  componentWillLoad(): void;
  toggleLikeClick: EventEmitter<boolean>;
  onClickHandler(): void;
  isActivePropHandler(): void;
  render(): any;
}
