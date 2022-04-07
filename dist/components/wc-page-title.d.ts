import type { Components, JSX } from "../types/components";

interface WcPageTitle extends Components.WcPageTitle, HTMLElement {}
export const WcPageTitle: {
  prototype: WcPageTitle;
  new (): WcPageTitle;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
