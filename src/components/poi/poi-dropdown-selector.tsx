"use client";

import { ChevronDown, ChevronLeft, ChevronRight, Compass, Map } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { type POI } from "@/lib/mock-data";

interface PoiDropdownSelectorProps {
    pois: POI[];
    selectedPoi: POI;
    onSelectPoi: (poi: POI) => void;
    onNavigateToMap: () => void;
}

export function PoiDropdownSelector({ pois, selectedPoi, onSelectPoi, onNavigateToMap }: PoiDropdownSelectorProps) {
    const locale = useLocale();
    const t = useTranslations("common");
    const tCat = useTranslations("categories");

    const currentIndex = pois.findIndex(p => p.id === selectedPoi.id);

    const handlePrev = () => {
        const prevIndex = (currentIndex - 1 + pois.length) % pois.length;
        onSelectPoi(pois[prevIndex]);
    };

    const handleNext = () => {
        const nextIndex = (currentIndex + 1) % pois.length;
        onSelectPoi(pois[nextIndex]);
    };

    const getPoiName = (p: POI) => p.localizations[locale]?.name || p.name;
    const getPoiCategory = (p: POI) => {
        try {
            return tCat(p.category);
        } catch {
            return p.categoryLabel;
        }
    };

    return (
        <div className="w-full max-w-full bg-card border border-border rounded-2xl p-3 sm:p-4 shadow-xs overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                {/* Left: Dropdown Label & Native/Custom Select */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-muted-foreground font-semibold mb-1.5 min-w-0">
                        <Compass className="size-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">
                            {t("selectDestination")} ({pois.length} {t("locationsCount")}):
                        </span>
                    </div>

                    <div className="relative flex items-center min-w-0">
                        <select
                            value={selectedPoi.id}
                            onChange={e => {
                                const found = pois.find(p => p.id === e.target.value);
                                if (found) onSelectPoi(found);
                            }}
                            className="w-full h-10 sm:h-11 pl-3 pr-9 text-xs sm:text-sm font-semibold text-foreground bg-background border-2 border-emerald-600/40 focus:border-emerald-600 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none cursor-pointer transition-all truncate"
                            aria-label={t("selectDestination")}
                        >
                            {pois.map((poi, idx) => (
                                <option key={poi.id} value={poi.id} className="py-2 text-foreground bg-background">
                                    {idx + 1}. {getPoiName(poi)} — {getPoiCategory(poi)}
                                </option>
                            ))}
                        </select>

                        {/* Dropdown Chevron Icon */}
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600">
                            <ChevronDown className="size-4 stroke-[2.5]" />
                        </div>
                    </div>
                </div>

                {/* Right: Quick Previous / Next Buttons & Map Navigation Button */}
                <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0 pt-0.5 sm:pt-4">
                    <div className="flex items-center gap-1.5">
                        {/* Previous Button */}
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handlePrev}
                            title={t("prev")}
                            aria-label={t("prev")}
                            className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border-border hover:bg-muted"
                        >
                            <ChevronLeft className="size-4" />
                        </Button>

                        {/* Step indicator */}
                        <span className="text-xs font-semibold text-muted-foreground px-1 tabular-nums">
                            {currentIndex + 1} / {pois.length}
                        </span>

                        {/* Next Button */}
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handleNext}
                            title={t("next")}
                            aria-label={t("next")}
                            className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl border-border hover:bg-muted"
                        >
                            <ChevronRight className="size-4" />
                        </Button>
                    </div>

                    {/* Navigation Button/Icon to Map */}
                    <Button
                        onClick={onNavigateToMap}
                        className="h-9 sm:h-10 px-3 sm:px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors shrink-0"
                        title={t("map")}
                    >
                        <Map className="size-3.5 sm:size-4 shrink-0" />
                        <span>{t("map")}</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}
