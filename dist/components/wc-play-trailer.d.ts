import type { Components, JSX } from "../types/components";

interface WcPlayTrailer extends Components.WcPlayTrailer, HTMLElement {}
export const WcPlayTrailer: {
  prototype: WcPlayTrailer;
  new (): WcPlayTrailer;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
