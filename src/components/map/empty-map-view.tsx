"use client";

import { ArrowLeft, Compass, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

interface EmptyMapViewProps {
    onBackToPoi: () => void;
}

export function EmptyMapView({ onBackToPoi }: EmptyMapViewProps) {
    const t = useTranslations("common");
    const tNav = useTranslations("nav");

    return (
        <div className="w-full max-w-full space-y-4">
            {/* Top Toolbar for Map */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 sm:p-3 rounded-2xl bg-card border border-border shadow-xs">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                    <button
                        onClick={onBackToPoi}
                        className="h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl border border-border bg-background hover:bg-muted text-xs font-semibold flex items-center gap-1.5 transition-colors text-foreground shrink-0"
                    >
                        <ArrowLeft className="size-3.5 sm:size-4 text-emerald-600" />
                        <span>{t("backToPoi")}</span>
                    </button>
                    <div className="hidden sm:block h-4 w-px bg-border" />
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground truncate">
                        <MapPin className="size-3.5 sm:size-4 text-emerald-600 shrink-0" />
                        <span className="truncate">{tNav("exploreMap")} (986m)</span>
                    </div>
                </div>

                <div className="text-xs text-muted-foreground font-medium flex items-center gap-1.5 shrink-0">
                    <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{t("emptyMapArea")}</span>
                </div>
            </div>

            {/* Empty Map Container - Left blank as requested ("để trống không có gì trong đó") */}
            <div
                className="w-full min-h-[420px] sm:min-h-[560px] rounded-2xl border-2 border-dashed border-border/70 bg-muted/20 flex flex-col items-center justify-center p-6 text-center"
                aria-label={t("emptyMapTitle")}
            >
                <div className="max-w-xs space-y-2 text-muted-foreground">
                    <div className="size-12 rounded-2xl bg-muted border border-border mx-auto flex items-center justify-center text-muted-foreground/60 shadow-xs">
                        <Compass className="size-6 stroke-1 text-emerald-600" />
                    </div>
                    <p className="text-xs text-muted-foreground font-medium">{t("emptyMapTitle")}</p>
                    <p className="text-[11px] text-muted-foreground/80">{t("emptyMapDesc")}</p>
                    <div className="pt-2">
                        <Button
                            onClick={onBackToPoi}
                            variant="outline"
                            size="sm"
                            className="text-xs border-emerald-600/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
                        >
                            {t("viewScenicSpots", { count: 5 })}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
