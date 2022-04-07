import type { Components, JSX } from "../types/components";

interface WcFiveStars extends Components.WcFiveStars, HTMLElement {}
export const WcFiveStars: {
  prototype: WcFiveStars;
  new (): WcFiveStars;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
