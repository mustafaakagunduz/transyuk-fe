import { Link } from 'react-router';
import { Leaf, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/LanguageContext"

const Footer = () => {
    const { t, language, changeLanguage } = useLanguage();

    const toggleLanguage = () => {
        const newLanguage = language === "tr" ? "en" : "tr";
        changeLanguage(newLanguage);
    };

    return (
        <footer className="w-full bg-green-50 border-t py-6 md:py-12">
            <div className="mx-auto px-4 md:px-6 max-w-7xl">
                <div className="grid gap-8 lg:grid-cols-2">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Leaf className="h-6 w-6 text-green-600" />
                            <span className="text-xl font-bold">Transyük</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {t("footer.description")}
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            className="border-green-600 text-green-600 hover:bg-green-100"
                            onClick={toggleLanguage}
                        >
                            <Globe className="h-4 w-4 mr-2" />
                            {language === "tr" ? "English" : "Türkçe"}
                        </Button>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-bold">{t("footer.quickLinks")}</h3>
                        <ul className="space-y-2">
                            <li><Link to="#hero" className="text-sm hover:text-green-600 transition-colors">{t("navbar.home")}</Link></li>
                            <li><Link to="#about" className="text-sm hover:text-green-600 transition-colors">{t("navbar.about")}</Link></li>
                            <li><Link to="#services" className="text-sm hover:text-green-600 transition-colors">{t("navbar.services")}</Link></li>
                            <li><Link to="#contact" className="text-sm hover:text-green-600 transition-colors">{t("navbar.contact")}</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-bold">{t("footer.services")}</h3>
                        <ul className="space-y-2">
                            <li><Link to="#" className="text-sm hover:text-green-600 transition-colors">{t("services.items.0.title")}</Link></li>
                            <li><Link to="#" className="text-sm hover:text-green-600 transition-colors">{t("services.items.1.title")}</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} Transyük. {t("footer.copyright")}
                    </p>
                    <div className="flex gap-4">
                        <Link to="#" className="text-xs hover:text-green-600 transition-colors">{t("footer.privacyPolicy")}</Link>
                        <Link to="#" className="text-xs hover:text-green-600 transition-colors">{t("footer.termsOfUse")}</Link>
                        <Link to="#" className="text-xs hover:text-green-600 transition-colors">{t("footer.pdpl")}</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
