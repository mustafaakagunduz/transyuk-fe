// src/lib/config.ts
export const config = {
    // Environment bilgileri
    env: import.meta.env.VITE_APP_ENV || 'development',
    isDevelopment: import.meta.env.VITE_APP_ENV === 'development',
    isProduction: import.meta.env.VITE_APP_ENV === 'production',

    // API ayarları
    api: {
        baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
        timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '15000'),
    },

    // Site ayarları
    site: {
        url: import.meta.env.VITE_SITE_URL || 'http://localhost:3000',
        name: 'Transyük',
        description: 'Navlun ve Kargo Takip Sistemi'
    },

    // Feature flags
    features: {
        analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
        debug: import.meta.env.VITE_ENABLE_DEBUG === 'true',
        mockData: import.meta.env.VITE_ENABLE_MOCK_DATA === 'true',
    },

    // Security
    security: {
        recaptchaSiteKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY || '',
    },

    // Logging
    logging: {
        level: import.meta.env.VITE_LOG_LEVEL || 'info',
    },

    // CDN (gerekirse)
    cdn: {
        url: import.meta.env.VITE_CDN_URL || '',
    }
};

// Environment kontrolü için helper functions
export const isDev = () => config.isDevelopment;
export const isProd = () => config.isProduction;

// Console log helper (sadece development'da loglar)
export const devLog = (...args: any[]) => {
    if (config.isDevelopment && config.features.debug) {
        console.log(...args);
    }
};

export const devError = (...args: any[]) => {
    if (config.isDevelopment) {
        console.error(...args);
    }
};

// API URL helper
export const getApiUrl = (endpoint?: string) => {
    const baseUrl = config.api.baseUrl;
    return endpoint ? `${baseUrl}${endpoint.startsWith('/') ? '' : '/'}${endpoint}` : baseUrl;
};