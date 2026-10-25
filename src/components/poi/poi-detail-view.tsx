"use client";

import {
    ArrowLeft,
    BookOpen,
    CheckCircle2,
    Clock,
    Compass,
    Heart,
    MapPin,
    Navigation,
    Pause,
    Play,
    Radio,
    Share2,
    Sparkles,
    Star,
    Volume2,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type POI } from "@/lib/mock-data";

interface PoiDetailViewProps {
    poi: POI | null;
    onClose?: () => void;
    onBack?: () => void;
    onSelectNearby?: (poi: POI) => void;
    allPois?: POI[];
}

export function PoiDetailView({ poi, onClose, onBack, onSelectNearby, allPois = [] }: PoiDetailViewProps) {
    const selectedLang = useLocale();
    const t = useTranslations("common");
    const tPoi = useTranslations("poi");
    const tCat = useTranslations("categories");

    const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
    const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
    const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
    const [isFavorite, setIsFavorite] = useState<boolean>(false);

    if (!poi) {
        return (
            <div className="h-full min-h-[360px] flex flex-col items-center justify-center p-6 text-center text-muted-foreground border rounded-2xl bg-card">
                <Compass className="size-12 stroke-1 text-muted-foreground/60 mb-3" />
                <h3 className="text-base font-semibold text-foreground">{t("noPoiSelected")}</h3>
                <p className="text-xs max-w-xs mt-1">{t("noPoiSelectedDesc")}</p>
            </div>
        );
    }

    const currentLocalization = poi.localizations[selectedLang] ||
        poi.localizations.vi || {
            name: poi.name,
            description: poi.description,
            langLabel: selectedLang === "en" ? "English" : "Tiếng Việt",
        };

    const nearbyPois = allPois.filter(p => p.id !== poi.id).slice(0, 3);

    const getPoiCategory = (p: POI) => {
        try {
            return tCat(p.category);
        } catch {
            return p.categoryLabel;
        }
    };

    const formatOpeningHours = (hours: string) => {
        if (selectedLang === "en") {
            return hours.replace("Mở cửa hàng ngày", "Open daily");
        }
        return hours;
    };

    return (
        <div className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden shadow-xs w-full max-w-full">
            {/* Mobile Top Navigation Bar (if onBack provided) */}
            {onBack && (
                <div className="md:hidden flex items-center justify-between p-3 border-b border-border bg-background sticky top-0 z-20">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800"
                    >
                        <ArrowLeft className="size-4" />
                        <span>{t("backToList")}</span>
                    </button>
                    <span className="text-[11px] font-medium text-muted-foreground truncate max-w-[180px]">
                        {currentLocalization.name}
                    </span>
                </div>
            )}

            {/* Header / Media Gallery */}
            <div className="relative w-full h-56 sm:h-72 md:h-80 bg-muted overflow-hidden shrink-0">
                <img
                    src={poi.images[activeImageIndex] || poi.images[0]}
                    alt={currentLocalization.name}
                    className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Top Overlay Controls */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <Badge
                        variant="secondary"
                        className="backdrop-blur-md bg-black/60 text-emerald-300 border border-emerald-400/30 font-semibold text-[11px]"
                    >
                        {getPoiCategory(poi)}
                    </Badge>

                    <div className="flex items-center gap-1.5">
                        <button
                            onClick={() => setIsFavorite(!isFavorite)}
                            aria-label="Yêu thích"
                            className={`size-8 rounded-full backdrop-blur-md flex items-center justify-center transition-colors ${
                                isFavorite ? "bg-red-500 text-white" : "bg-black/50 text-white hover:bg-black/70"
                            }`}
                        >
                            <Heart className="size-4 fill-current" />
                        </button>
                        {onClose && (
                            <button
                                onClick={onClose}
                                aria-label="Đóng"
                                className="size-8 rounded-full bg-black/50 text-white backdrop-blur-md flex items-center justify-center hover:bg-black/70 text-sm font-bold"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                </div>

                {/* Bottom Overlay Title & Rating */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="flex items-center gap-1 text-xs text-amber-400 font-semibold bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-sm border border-amber-400/20">
                            <Star className="size-3.5 fill-current" />
                            {poi.rating}
                        </span>
                        <span className="text-[11px] text-zinc-300">
                            ({poi.reviewsCount} {t("reviews")})
                        </span>
                        <span className="text-[11px] text-zinc-300">
                            • {poi.listenCount.toLocaleString()} {t("listens")}
                        </span>
                    </div>
                    <h2 className="text-base sm:text-xl font-bold leading-tight drop-shadow-md">
                        {currentLocalization.name}
                    </h2>
                </div>
            </div>

            {/* Photo Thumbnails Switcher */}
            {poi.images.length > 1 && (
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 border-b border-border bg-muted/20 overflow-x-auto w-full max-w-full">
                    {poi.images.map((img, idx) => (
                        <button
                            key={img}
                            onClick={() => setActiveImageIndex(idx)}
                            className={`size-11 sm:size-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                                activeImageIndex === idx
                                    ? "border-emerald-600 ring-2 ring-emerald-500/30"
                                    : "border-border opacity-70 hover:opacity-100"
                            }`}
                        >
                            <img src={img} alt="" className="size-full object-cover" />
                        </button>
                    ))}
                </div>
            )}

            {/* Content Body */}
            <div className="p-3.5 sm:p-5 space-y-4 sm:space-y-5 text-sm">
                {/* PROMINENT INTRODUCTION / GIỚI THIỆU ĐỊA ĐIỂM */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/25 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider">
                        <BookOpen className="size-4 text-emerald-600 shrink-0" />
                        <span>{t("meaningAndIntro")}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-foreground font-normal">
                        {currentLocalization.description}
                    </p>
                </div>

                {/* 3. Multilingual Audio Guide Player */}
                <div className="p-3 sm:p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                            <div className="size-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs shrink-0">
                                <Volume2 className="size-4" />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-foreground truncate">{t("audioTitle")}</h4>
                                <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
                                    {t("audioSubtitle")} ({currentLocalization.langLabel})
                                </p>
                            </div>
                        </div>

                        <Badge variant="success" className="text-[10px] gap-1 shrink-0">
                            <CheckCircle2 className="size-3" />
                            {poi.audioStatus === "completed" ? t("audioReady") : t("audioProcessing")}
                        </Badge>
                    </div>

                    {/* Progress Bar & Waveform */}
                    <div className="space-y-1">
                        <div className="h-1.5 w-full bg-emerald-500/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-emerald-600 transition-all duration-300"
                                style={{ width: "38%" }}
                            />
                        </div>
                        <div className="flex justify-between text-[10px] text-muted-foreground">
                            <span>01:25</span>
                            <span>03:50</span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between pt-1 gap-2 flex-wrap sm:flex-nowrap">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                            <button
                                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                                className="h-8 px-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1.5 text-xs font-medium transition-colors shadow-xs"
                            >
                                {isPlayingAudio ? (
                                    <>
                                        <Pause className="size-3.5 fill-current" />
                                        <span>{tPoi("stopAudio")}</span>
                                    </>
                                ) : (
                                    <>
                                        <Play className="size-3.5 fill-current" />
                                        <span>{tPoi("playAudio")}</span>
                                    </>
                                )}
                            </button>

                            <button
                                onClick={() =>
                                    setPlaybackSpeed(prev => (prev === 1.0 ? 1.25 : prev === 1.25 ? 1.5 : 1.0))
                                }
                                className="h-8 px-2 rounded-lg bg-background border border-border text-xs font-medium hover:bg-muted"
                            >
                                {playbackSpeed}x
                            </button>
                        </div>

                        <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-muted-foreground shrink-0">
                            <Sparkles className="size-3 text-emerald-600" />
                            <span>{t("aiTtsModel")}</span>
                        </div>
                    </div>
                </div>

                {/* 4. Specifications & Geofence Details */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 sm:p-3 rounded-xl bg-muted/40 border border-border flex items-start gap-2 min-w-0">
                        <Radio className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                            <span className="text-[10px] sm:text-[11px] text-muted-foreground block truncate">
                                {t("geofence")}
                            </span>
                            <span className="font-semibold text-foreground truncate block">
                                {poi.geofenceRadius} {t("metersUnit")}
                            </span>
                        </div>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-xl bg-muted/40 border border-border flex items-start gap-2 min-w-0">
                        <Clock className="size-4 text-teal-600 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                            <span className="text-[10px] sm:text-[11px] text-muted-foreground block truncate">
                                {t("openingHours")}
                            </span>
                            <span className="font-semibold text-foreground truncate block">
                                {formatOpeningHours(poi.openingHours)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* 5. Address & Coordinates */}
                <div className="p-3 rounded-xl bg-muted/40 border border-border space-y-1 text-xs min-w-0">
                    <div className="flex items-start gap-2 min-w-0">
                        <MapPin className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-foreground break-words min-w-0">{poi.address}</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground pl-6 truncate">
                        {tPoi("coordinates")}: {poi.location.lat.toFixed(6)}, {poi.location.lng.toFixed(6)}
                    </div>
                </div>

                {/* 6. Directions Button */}
                <div className="flex items-center gap-2 pt-1">
                    <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${poi.location.lat},${poi.location.lng}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 min-w-0"
                    >
                        <Button className="w-full h-10 text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-sm">
                            <Navigation className="size-4 shrink-0" />
                            <span className="truncate">{t("directionsToPoint")}</span>
                        </Button>
                    </a>
                    <Button variant="outline" size="icon" className="h-10 w-10 shrink-0" aria-label="Chia sẻ">
                        <Share2 className="size-4" />
                    </Button>
                </div>

                {/* 7. Nearby Recommended POIs */}
                {nearbyPois.length > 0 && (
                    <div className="pt-3 border-t border-border">
                        <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5">
                            {t("nearbyTitle")}
                        </h4>
                        <div className="space-y-2">
                            {nearbyPois.map(near => {
                                const nearLoc = near.localizations[selectedLang] || near.localizations.vi || near;
                                return (
                                    <button
                                        key={near.id}
                                        onClick={() => onSelectNearby && onSelectNearby(near)}
                                        className="w-full p-2.5 rounded-xl border border-border hover:border-emerald-500/50 bg-background hover:bg-muted/50 transition-all flex items-center gap-3 text-left min-w-0"
                                    >
                                        <img
                                            src={near.images[0]}
                                            alt={nearLoc.name}
                                            className="size-11 sm:size-12 rounded-lg object-cover shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <div className="font-semibold text-xs text-foreground truncate">
                                                {nearLoc.name}
                                            </div>
                                            <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 mt-0.5 truncate">
                                                <span>{getPoiCategory(near)}</span>
                                                <span>•</span>
                                                <span className="text-emerald-600 font-medium">
                                                    {t("geofence")} {near.geofenceRadius}m
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
