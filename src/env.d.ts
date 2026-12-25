declare module '*.astro' {
  const component: (props: Record<string, unknown>) => unknown;
  export default component;
}

declare namespace App {
  interface Locals {
    linkPreviewImage?: { image: import('astro').ImageMetadata; alt: string };
  }
}
