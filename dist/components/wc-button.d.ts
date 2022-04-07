import type { Components, JSX } from "../types/components";

interface WcButton extends Components.WcButton, HTMLElement {}
export const WcButton: {
  prototype: WcButton;
  new (): WcButton;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
