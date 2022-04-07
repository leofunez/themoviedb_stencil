import type { Components, JSX } from "../types/components";

interface WcFooter extends Components.WcFooter, HTMLElement {}
export const WcFooter: {
  prototype: WcFooter;
  new (): WcFooter;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
