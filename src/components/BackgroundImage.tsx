import { useAuth } from "@/context/AuthContext";
import { useLocation } from 'react-router';

export default function BackgroundImage() {
    const { user } = useAuth();
    const { pathname } = useLocation();

    // Sadece ana sayfada ve login olmamış kullanıcılar için göster
    const shouldShowBackground = pathname === "/" && !user;

    if (!shouldShowBackground) return null;

    return (
        <div className="fixed inset-0 z-0">
            <img
                src="/assets/images/eco-trans.webp"
                alt="Ekolojik taşımacılık - Otoyolda kamyonlar"
                className="absolute inset-0 h-full w-full object-cover object-center"
                fetchPriority="high"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
    );
}