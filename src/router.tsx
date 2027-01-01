import type { ComponentType } from "react";
import { createBrowserRouter, Navigate, redirect, type RouteObject } from "react-router";
import { getCookie } from "@/lib/cookieUtils";
import RootLayout from "@/app/layout";
import NotFound from "@/app/not-found";

type PageModule = { default: ComponentType };

function PageLoader() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600" />
        </div>
    );
}

/**
 * Next.js App Router'daki dosya tabanlı yönlendirme korunuyor:
 * src/app/**\/page.tsx dosyaları otomatik olarak route'a dönüşür,
 * [param] klasörleri :param olur. Sayfalar lazy olarak yüklenir.
 */
const pages = import.meta.glob<PageModule>("./app/**/page.tsx");

const toPath = (file: string) =>
    file
        .replace(/^\.\/app/, "")
        .replace(/\/page\.tsx$/, "")
        .replace(/\[([^\]]+)\]/g, ":$1") || "/";

const lazyPage = (load: () => Promise<PageModule>): RouteObject["lazy"] =>
    async () => ({ Component: (await load()).default });

const rootRoutes: RouteObject[] = [];
const dashboardRoutes: RouteObject[] = [];

for (const [file, load] of Object.entries(pages)) {
    const path = toPath(file);
    if (path === "/dashboard" || path.startsWith("/dashboard/")) {
        const rel = path.slice("/dashboard".length).replace(/^\//, "");
        dashboardRoutes.push(rel ? { path: rel, lazy: lazyPage(load) } : { index: true, lazy: lazyPage(load) });
    } else if (path === "/") {
        rootRoutes.push({ index: true, lazy: lazyPage(load) });
    } else {
        rootRoutes.push({ path: path.slice(1), lazy: lazyPage(load) });
    }
}

/** Eski Next.js middleware'inin karşılığı: token yoksa /login'e yönlendir. */
const requireToken = () => {
    const token = getCookie("accessToken");
    return token ? null : redirect("/login");
};

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        HydrateFallback: PageLoader,
        children: [
            ...rootRoutes,
            { path: "home", element: <Navigate to="/" replace /> },
            {
                path: "dashboard",
                loader: requireToken,
                lazy: async () => ({ Component: (await import("@/app/dashboard/layout")).default }),
                children: dashboardRoutes,
            },
            { path: "*", Component: NotFound },
        ],
    },
]);
