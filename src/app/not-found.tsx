import { Link } from "react-router";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 text-center">
            <h1 className="text-4xl font-bold text-gray-800">404</h1>
            <p className="text-gray-600">Aradığınız sayfa bulunamadı.</p>
            <Link to="/" className="text-green-600 hover:underline">
                Ana sayfaya dön
            </Link>
        </div>
    );
}
