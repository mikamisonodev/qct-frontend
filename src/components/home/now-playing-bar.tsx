"use client";

import { cn } from "cn";
import {
    HeadphonesIcon,
    PauseIcon,
    PlayIcon,
    RadioIcon,
    RotateCcwIcon,
    RotateCwIcon,
    Volume2Icon,
    VolumeXIcon,
    XIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import * as React from "react";

import { getPoiBannerImage, type SupportedLanguage } from "@/api/poi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export interface ActiveAudioTrack {
    poiId: string;
    poiName: string;
    language: SupportedLanguage;
    audioUrl: string;
    audioPriority?: number;
    geofenceRadius?: number;
    distanceMeters?: number;
    isInsideGeofence: boolean;
}

interface NowPlayingBarProps {
    track: ActiveAudioTrack | null;
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    isMuted: boolean;
    onTogglePlay: () => void;
    onSeek: (seconds: number) => void;
    onToggleMute: () => void;
    onSkip: (deltaSeconds: number) => void;
    onClose: () => void;
    className?: string;
}

function formatDuration(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function NowPlayingBar({
    track,
    isPlaying,
    currentTime,
    duration,
    isMuted,
    onTogglePlay,
    onSeek,
    onToggleMute,
    onSkip,
    onClose,
    className,
}: NowPlayingBarProps) {
    const t = useTranslations("HomePage");
    const [imageError, setImageError] = React.useState(false);

    if (!track) {
        return null;
    }

    const bannerUrl = getPoiBannerImage(track.poiId);
    const progressPercent = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

    return (
        <aside
            role="region"
            aria-label={t("nowPlaying")}
            className={cn(
                "fixed bottom-4 left-1/2 z-30 -translate-x-1/2",
                "w-[calc(100%-2rem)] max-w-xl",
                "rounded-2xl border border-border/80 bg-card/95 p-3.5 sm:p-4 text-card-foreground shadow-2xl backdrop-blur-md",
                "transition-all duration-300 ease-out animate-in fade-in slide-in-from-bottom-5",
                className,
            )}
        >
            <div className="flex items-center gap-3">
                {/* Thumbnail / Cover Art */}
                <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-muted/50">
                    {!imageError ? (
                        <Image
                            src={bannerUrl}
                            alt={track.poiName}
                            fill
                            sizes="48px"
                            className="object-cover"
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        <div className="flex size-full items-center justify-center text-muted-foreground">
                            <HeadphonesIcon className="size-5" />
                        </div>
                    )}
                    {isPlaying && (
                        <div
                            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]"
                            aria-hidden="true"
                        >
                            <span className="relative flex size-3">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex size-3 rounded-full bg-primary" />
                            </span>
                        </div>
                    )}
                </div>

                {/* Track Details & Status */}
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                            {t("nowPlaying")}
                        </span>
                        {track.isInsideGeofence ? (
                            <Badge
                                variant="default"
                                className="h-4.5 gap-1 bg-emerald-600/90 px-1.5 py-0 text-[10px] font-normal hover:bg-emerald-600 dark:bg-emerald-500/90"
                            >
                                <RadioIcon className="size-2.5 animate-pulse" />
                                <span>
                                    {t("geofenceActive", {
                                        distance: Math.round(track.distanceMeters ?? 0),
                                    })}
                                </span>
                            </Badge>
                        ) : (
                            <Badge variant="outline" className="h-4.5 px-1.5 py-0 text-[10px] text-muted-foreground">
                                {t("geofenceExited")}
                            </Badge>
                        )}
                        {typeof track.audioPriority === "number" && track.audioPriority > 0 && (
                            <Badge variant="secondary" className="h-4.5 px-1.5 py-0 text-[10px] font-normal">
                                {t("audioPriority", { priority: track.audioPriority })}
                            </Badge>
                        )}
                    </div>

                    <p className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
                        {track.poiName}
                    </p>
                </div>

                {/* Dismiss Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
                    onClick={onClose}
                    aria-label={t("closePlayer")}
                >
                    <XIcon className="size-4" />
                </Button>
            </div>

            {/* Scrubber / Progress Slider */}
            <div className="mt-2.5 flex items-center gap-2">
                <span className="w-8 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
                    {formatDuration(currentTime)}
                </span>
                <div className="flex-1">
                    <Slider
                        value={[currentTime]}
                        max={duration > 0 ? duration : 100}
                        step={1}
                        onValueChange={val => {
                            const nextSec = Array.isArray(val) ? val[0] : val;
                            if (typeof nextSec === "number") {
                                onSeek(nextSec);
                            }
                        }}
                        aria-label="Audio progress"
                    />
                </div>
                <span className="w-8 shrink-0 text-[11px] tabular-nums text-muted-foreground">
                    {formatDuration(duration)}
                </span>
            </div>

            {/* Control Bar */}
            <div className="mt-2 flex items-center justify-between">
                {/* Language Indicator */}
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Badge variant="outline" className="text-[10px] font-mono uppercase tracking-wider">
                        {track.language}
                    </Badge>
                    <span className="hidden text-[11px] sm:inline">{progressPercent.toFixed(0)}%</span>
                </div>

                {/* Playback Controls */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground hover:text-foreground"
                        onClick={() => onSkip(-10)}
                        aria-label="Skip back 10 seconds"
                    >
                        <RotateCcwIcon className="size-4" />
                    </Button>

                    <Button
                        variant="default"
                        size="icon"
                        className="size-10 rounded-full shadow-md transition-transform active:scale-95"
                        onClick={onTogglePlay}
                        aria-label={isPlaying ? t("pauseAudio") : t("playAudio")}
                    >
                        {isPlaying ? <PauseIcon className="size-5" /> : <PlayIcon className="size-5 fill-current" />}
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground hover:text-foreground"
                        onClick={() => onSkip(10)}
                        aria-label="Skip forward 10 seconds"
                    >
                        <RotateCwIcon className="size-4" />
                    </Button>
                </div>

                {/* Audio Volume Controls */}
                <div className="flex items-center justify-end">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-muted-foreground hover:text-foreground"
                        onClick={onToggleMute}
                        aria-label={isMuted ? t("unmute") : t("mute")}
                    >
                        {isMuted ? <VolumeXIcon className="size-4" /> : <Volume2Icon className="size-4" />}
                    </Button>
                </div>
            </div>
        </aside>
    );
}
