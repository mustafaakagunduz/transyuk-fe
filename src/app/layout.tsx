import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/toaster";
import ReduxProvider from "@/providers/ReduxProvider";
import BackgroundImage from "@/components/BackgroundImage";

/**
 * Next.js'in varsayılan kaydırma davranışını taklit eder:
 * sayfa değişince en üste, hash varsa ilgili elemana kaydırır.
 */
function ScrollManager() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const el = document.getElementById(decodeURIComponent(hash.slice(1)));
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
                return;
            }
        }
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    return null;
}

export default function RootLayout() {
    return (
        <ReduxProvider>
            <AuthProvider>
                <LanguageProvider>
                    <ScrollManager />
                    <BackgroundImage />
                    <div className="relative z-10">
                        <Outlet />
                    </div>
                </LanguageProvider>
            </AuthProvider>
            <Toaster />
        </ReduxProvider>
    );
}
