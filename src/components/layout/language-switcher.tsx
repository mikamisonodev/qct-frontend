"use client";

import { Check, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";

const LANGUAGES = [
    { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
    { code: "en", label: "English", flag: "🇬🇧" },
];

export function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const currentLocale = useLocale();
    const t = useTranslations("common");
    const [isPending, startTransition] = useTransition();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentLang = LANGUAGES.find(l => l.code === currentLocale) || LANGUAGES[0];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelectLanguage = (code: string) => {
        setIsOpen(false);
        if (code === currentLocale) return;
        startTransition(() => {
            router.replace(pathname, { locale: code });
        });
    };

    return (
        <div className="relative inline-block" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                disabled={isPending}
                className="h-8 px-2.5 rounded-lg border border-border bg-background hover:bg-muted text-foreground flex items-center gap-1.5 text-xs font-medium transition-colors shadow-xs"
            >
                <span className="text-sm">{currentLang.flag}</span>
                <span className="hidden sm:inline">{currentLang.label}</span>
                <Globe className="size-3.5 text-muted-foreground ml-0.5" />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-1.5 w-44 rounded-xl bg-popover text-popover-foreground border border-border shadow-lg p-1 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="text-[10px] uppercase font-semibold text-muted-foreground px-2 py-1">
                        {t("selectLanguage")}
                    </div>
                    {LANGUAGES.map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => handleSelectLanguage(lang.code)}
                            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs hover:bg-muted transition-colors text-left font-medium"
                        >
                            <span className="flex items-center gap-2">
                                <span className="text-sm">{lang.flag}</span>
                                <span>{lang.label}</span>
                            </span>
                            {currentLocale === lang.code && <Check className="size-3.5 text-primary" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
