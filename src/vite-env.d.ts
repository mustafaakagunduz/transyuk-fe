/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
    readonly VITE_BACKEND_URL?: string;
    readonly VITE_APP_ENV?: string;
    readonly VITE_SITE_URL?: string;
    readonly VITE_ENABLE_ANALYTICS?: string;
    readonly VITE_ENABLE_DEBUG?: string;
    readonly VITE_API_TIMEOUT?: string;
    readonly VITE_RECAPTCHA_SITE_KEY?: string;
    readonly VITE_ENABLE_MOCK_DATA?: string;
    readonly VITE_LOG_LEVEL?: string;
    readonly VITE_CDN_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
