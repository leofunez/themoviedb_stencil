import { EventEmitter } from "../../stencil-public-runtime";
export declare class WC_VideoOverlay {
  isActive: boolean;
  videoSource: string;
  isOpen: boolean;
  componentWillLoad(): void;
  closeVideoOverlay: EventEmitter<boolean>;
  closeVideoHandler(): void;
  openVideoOverlayHandler(): void;
  render(): any;
}
