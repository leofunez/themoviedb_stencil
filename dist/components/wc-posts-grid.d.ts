import type { Components, JSX } from "../types/components";

interface WcPostsGrid extends Components.WcPostsGrid, HTMLElement {}
export const WcPostsGrid: {
  prototype: WcPostsGrid;
  new (): WcPostsGrid;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
