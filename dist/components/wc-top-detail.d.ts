import type { Components, JSX } from "../types/components";

interface WcTopDetail extends Components.WcTopDetail, HTMLElement {}
export const WcTopDetail: {
  prototype: WcTopDetail;
  new (): WcTopDetail;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
