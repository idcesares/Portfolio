/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
/// <reference path="../design-system/components/membrane.d.ts" />

interface Window {
  /** Set by the Membrane script to avoid registering its handlers twice. */
  __membranePalette?: boolean;
}
