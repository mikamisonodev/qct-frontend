declare module "bun" {
    interface Env {
        readonly NODE_ENV: "development" | "production" | "test";
        readonly NEXT_PUBLIC_API_BASE_URL: string;
    }
}

declare module "@serwist/next/worker" {
    export const defaultCache: any;
}

interface ServiceWorkerGlobalScope extends EventTarget {
    __SW_MANIFEST: any;
    skipWaiting(): Promise<void>;
    clients: any;
    addEventListener(type: string, listener: (event: any) => void): void;
}
