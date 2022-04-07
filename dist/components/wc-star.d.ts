import type { Components, JSX } from "../types/components";

interface WcStar extends Components.WcStar, HTMLElement {}
export const WcStar: {
  prototype: WcStar;
  new (): WcStar;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
