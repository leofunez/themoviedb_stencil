import type { Components, JSX } from "../types/components";

interface WcPostCard extends Components.WcPostCard, HTMLElement {}
export const WcPostCard: {
  prototype: WcPostCard;
  new (): WcPostCard;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
