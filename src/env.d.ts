/// <reference types="vite/client" />

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

interface ImportMetaEnv {
  readonly VITE_SITE_NAME: string;
  readonly VITE_SITE_AUTHOR: string;
  readonly VITE_SITE_KEYWORDS: string;
  readonly VITE_SITE_DES: string;
  readonly VITE_SITE_URL: string;
  readonly VITE_SITE_LOGO: string;
  readonly VITE_SITE_MAIN_LOGO: string;
  readonly VITE_SITE_APPLE_LOGO: string;
  readonly VITE_DESC_TEXT: string;
  readonly VITE_SITE_START: string;
  readonly VITE_SITE_ICP: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
