"use client";

import { Download, WifiOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const STANDALONE_QUERY = "(display-mode: standalone)";

function subscribeStandalone(onChange: () => void) {
    const mql = window.matchMedia(STANDALONE_QUERY);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
}

const getStandaloneSnapshot = () => window.matchMedia(STANDALONE_QUERY).matches;
const getStandaloneServerSnapshot = () => false;

export function PwaRegister() {
    const t = useTranslations("common");
    const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const isStandalone = useSyncExternalStore(subscribeStandalone, getStandaloneSnapshot, getStandaloneServerSnapshot);
    const [justInstalled, setJustInstalled] = useState<boolean>(false);
    const isInstalled = isStandalone || justInstalled;
    const [isOnline, setIsOnline] = useState<boolean>(true);
    const [showInstallBanner, setShowInstallBanner] = useState<boolean>(false);

    useEffect(() => {
        // Clean stale caches from old service worker
        if (typeof window !== "undefined" && "caches" in window) {
            caches.delete("qct-pwa-cache-v1");
        }

        // Service Worker registration (production only to prevent stale chunk caches in development)
        if (typeof window !== "undefined" && "serviceWorker" in navigator) {
            if (process.env.NODE_ENV === "development") {
                navigator.serviceWorker.getRegistrations().then(regs => {
                    regs.forEach(r => r.unregister());
                });
            } else {
                navigator.serviceWorker
                    .register("/sw.js")
                    .then(registration => {
                        console.log("QCT PWA Service Worker registered:", registration.scope);
                    })
                    .catch(err => {
                        console.warn("Service Worker registration skipped/failed:", err);
                    });
            }
        }

        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        // PWA Install prompt listener
        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setInstallPrompt(e as BeforeInstallPromptEvent);
            setShowInstallBanner(true);
        };

        window.addEventListener("beforeinstallprompt", handleBeforeInstall);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
            window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!installPrompt) return;
        await installPrompt.prompt();
        const choiceResult = await installPrompt.userChoice;
        if (choiceResult.outcome === "accepted") {
            setJustInstalled(true);
            setShowInstallBanner(false);
        }
        setInstallPrompt(null);
    };

    return (
        <>
            {/* Offline Alert Strip */}
            {!isOnline && (
                <div className="bg-amber-600 text-white text-xs px-4 py-1.5 flex items-center justify-center gap-2 font-medium z-50">
                    <WifiOff className="size-3.5" />
                    <span>{t("offlineAlert")}</span>
                </div>
            )}

            {/* Install PWA Prompt Banner */}
            {showInstallBanner && !isInstalled && (
                <div className="fixed bottom-4 right-4 z-50 max-w-sm bg-background border border-primary/30 p-3.5 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
                    <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Download className="size-5" />
                    </div>
                    <div className="flex-1 text-xs">
                        <div className="font-semibold text-foreground">{t("installPwaTitle")}</div>
                        <p className="text-muted-foreground mt-0.5">{t("installPwaDesc")}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Button size="xs" onClick={handleInstallClick}>
                            {t("installBtn")}
                        </Button>
                        <button
                            onClick={() => setShowInstallBanner(false)}
                            className="text-xs text-muted-foreground hover:text-foreground p-1"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
