"use client";

import { Compass, Map, Mountain, Sparkles } from "lucide-react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Link } from "@/i18n/navigation";

interface UserHeaderProps {
    searchQuery: string;
    onSearchChange: (q: string) => void;
    activeTab?: "poi" | "map";
    onTabChange?: (tab: "poi" | "map") => void;
}

export function UserHeader({
    searchQuery: _searchQuery,
    onSearchChange: _onSearchChange,
    activeTab = "poi",
    onTabChange,
}: UserHeaderProps) {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
            <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
                {/* Logo & Brand */}
                <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                    <div className="size-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-700 flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-shadow">
                        <Mountain className="size-5" />
                    </div>
                    <div>
                        <div className="font-bold text-sm tracking-tight text-foreground flex items-center gap-1.5">
                            <span>Bà Đen Smart Guide</span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                                986m • PWA
                            </span>
                        </div>
                        <p className="text-[10px] text-muted-foreground hidden sm:block">
                            Nóc nhà Nam Bộ • Thuyết minh Đa ngôn ngữ
                        </p>
                    </div>
                </Link>

                {/* View Navigation Switcher: Điểm đến vs Bản đồ */}
                {onTabChange && (
                    <div className="flex items-center bg-muted/60 p-1 rounded-xl border border-border">
                        <button
                            onClick={() => onTabChange("poi")}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                                activeTab === "poi"
                                    ? "bg-background text-emerald-700 dark:text-emerald-400 shadow-xs border border-border"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <Compass className="size-3.5" />
                            <span className="hidden sm:inline">Điểm đến</span>
                        </button>
                        <button
                            onClick={() => onTabChange("map")}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                                activeTab === "map"
                                    ? "bg-background text-emerald-700 dark:text-emerald-400 shadow-xs border border-border"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <Map className="size-3.5" />
                            <span>Bản đồ</span>
                        </button>
                    </div>
                )}

                {/* Right Action: Language Switcher */}
                <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden md:flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium px-2 py-1 rounded-lg bg-emerald-500/10">
                        <Sparkles className="size-3 text-emerald-600 animate-pulse" />
                        <span>Thuyết minh AI 4 thứ tiếng</span>
                    </div>

                    <LanguageSwitcher />
                </div>
            </div>
        </header>
    );
}
