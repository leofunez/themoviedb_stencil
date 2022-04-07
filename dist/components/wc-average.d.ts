import type { Components, JSX } from "../types/components";

interface WcAverage extends Components.WcAverage, HTMLElement {}
export const WcAverage: {
  prototype: WcAverage;
  new (): WcAverage;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
