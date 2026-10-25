"use client";

import { ChevronRight, Radio, Star, Volume2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { type POI } from "@/lib/mock-data";

interface PoiCardProps {
    poi: POI;
    isSelected: boolean;
    onSelect: (poi: POI) => void;
}

export function PoiCard({ poi, isSelected, onSelect }: PoiCardProps) {
    return (
        <Card
            onClick={() => onSelect(poi)}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md border overflow-hidden p-0 gap-0 ${
                isSelected
                    ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                    : "border-border hover:border-primary/40 bg-card"
            }`}
        >
            <div className="flex gap-3 p-3">
                {/* Thumbnail */}
                <div className="relative size-20 rounded-xl overflow-hidden bg-muted shrink-0">
                    <img
                        src={poi.images[0]}
                        alt={poi.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-1 left-1">
                        <Badge
                            variant="secondary"
                            className="text-[9px] px-1.5 py-0 bg-black/60 text-white backdrop-blur-sm border-none"
                        >
                            {poi.categoryLabel}
                        </Badge>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                            <h3 className="font-semibold text-sm text-foreground truncate">{poi.name}</h3>
                            <ChevronRight
                                className={`size-4 text-muted-foreground shrink-0 transition-transform ${isSelected ? "text-primary translate-x-0.5" : ""}`}
                            />
                        </div>

                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{poi.description}</p>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex items-center gap-2 pt-1.5 text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-0.5 text-amber-500 font-medium">
                            <Star className="size-3 fill-current" />
                            {poi.rating}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                            <Radio className="size-3 text-primary" />
                            {poi.geofenceRadius}m
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                            <Volume2 className="size-3" />
                            Đa ngôn ngữ
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    );
}
