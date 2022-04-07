import type { Components, JSX } from "../types/components";

interface WcBlockTitle extends Components.WcBlockTitle, HTMLElement {}
export const WcBlockTitle: {
  prototype: WcBlockTitle;
  new (): WcBlockTitle;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
