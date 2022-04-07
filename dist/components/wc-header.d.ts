import type { Components, JSX } from "../types/components";

interface WcHeader extends Components.WcHeader, HTMLElement {}
export const WcHeader: {
  prototype: WcHeader;
  new (): WcHeader;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
