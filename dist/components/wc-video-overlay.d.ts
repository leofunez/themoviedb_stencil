import type { Components, JSX } from "../types/components";

interface WcVideoOverlay extends Components.WcVideoOverlay, HTMLElement {}
export const WcVideoOverlay: {
  prototype: WcVideoOverlay;
  new (): WcVideoOverlay;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
