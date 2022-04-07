import type { Components, JSX } from "../types/components";

interface WcSlider extends Components.WcSlider, HTMLElement {}
export const WcSlider: {
  prototype: WcSlider;
  new (): WcSlider;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
