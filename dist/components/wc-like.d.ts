import type { Components, JSX } from "../types/components";

interface WcLike extends Components.WcLike, HTMLElement {}
export const WcLike: {
  prototype: WcLike;
  new (): WcLike;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
