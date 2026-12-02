/// <reference types="vite/client" />
/// <reference types="@shopify/remix-oxygen" />
/// <reference types="@shopify/oxygen-workers-types" />

// Enhance TypeScript's built-in typings.
import '@total-typescript/ts-reset';

import type {
  HydrogenContext,
  HydrogenSessionData,
  HydrogenEnv,
} from '@shopify/hydrogen';
import type {createAppLoadContext} from '~/lib/context';

declare global {
  /**
   * A global `process` object is only available during build to access NODE_ENV.
   */
  const process: {env: {
    KLAVIYO_PUBLIC_KEY: any;NODE_ENV: 'production' | 'development'
}};

  interface Env extends HydrogenEnv {
    PUBLIC_GA_TRACKING_ID: any;
    PUBLIC_FACEBOOK_PIXEL_ID: string;
    KLAVIYO_API_KEY: string;
    KLAVIYO_LIST_ID: string;
    /** Preferred: send withdrawal confirmation emails via Resend */
    RESEND_API_KEY?: string;
    RESEND_FROM_EMAIL?: string;
    WITHDRAWAL_NOTIFY_EMAIL?: string;
    // declare additional Env parameter use in the fetch handler and Remix loader context here
  }
}

declare module '@shopify/remix-oxygen' {
  interface AppLoadContext
    extends Awaited<ReturnType<typeof createAppLoadContext>> {
    // to change context type, change the return of createAppLoadContext() instead
  }

  interface SessionData extends HydrogenSessionData {
    // declare local additions to the Remix session data here
  }
}
