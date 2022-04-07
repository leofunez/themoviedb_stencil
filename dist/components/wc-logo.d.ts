import type { Components, JSX } from "../types/components";

interface WcLogo extends Components.WcLogo, HTMLElement {}
export const WcLogo: {
  prototype: WcLogo;
  new (): WcLogo;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
