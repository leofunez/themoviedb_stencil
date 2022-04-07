import type { Components, JSX } from "../types/components";

interface WcSearchInput extends Components.WcSearchInput, HTMLElement {}
export const WcSearchInput: {
  prototype: WcSearchInput;
  new (): WcSearchInput;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
