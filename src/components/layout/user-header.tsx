"use client";

import { Compass, Map, Mountain, ShieldCheck, Sparkles } from "lucide-react";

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
            <div className="mx-auto flex h-14 sm:h-16 max-w-5xl items-center justify-between gap-1.5 px-2.5 sm:gap-3 sm:px-4">
                {/* Logo & Brand */}
                <Link href="/" className="flex items-center gap-2 shrink min-w-0 group">
                    <div className="size-8 sm:size-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-700 flex items-center justify-center text-white shadow-xs group-hover:shadow-md transition-shadow shrink-0">
                        <Mountain className="size-4 sm:size-5" />
                    </div>
                    <div className="min-w-0">
                        <div className="font-bold text-xs sm:text-sm tracking-tight text-foreground flex items-center gap-1.5">
                            <span className="truncate">Bà Đen Smart Guide</span>
                            <span className="hidden md:inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 shrink-0">
                                986m • PWA
                            </span>
                        </div>
                        <p className="text-[10px] text-muted-foreground hidden lg:block truncate">
                            Nóc nhà Nam Bộ • Thuyết minh Đa ngôn ngữ
                        </p>
                    </div>
                </Link>

                {/* View Navigation Switcher: Điểm đến vs Bản đồ */}
                {onTabChange && (
                    <div className="flex items-center bg-muted/70 p-0.5 sm:p-1 rounded-xl border border-border shrink-0">
                        <button
                            type="button"
                            onClick={() => onTabChange("poi")}
                            title="Điểm đến"
                            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                                activeTab === "poi"
                                    ? "bg-background text-emerald-700 dark:text-emerald-400 shadow-xs border border-border"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <Compass className="size-3.5" />
                            <span className="hidden sm:inline">Điểm đến</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => onTabChange("map")}
                            title="Bản đồ"
                            className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                                activeTab === "map"
                                    ? "bg-background text-emerald-700 dark:text-emerald-400 shadow-xs border border-border"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <Map className="size-3.5" />
                            <span className="hidden sm:inline">Bản đồ</span>
                        </button>
                    </div>
                )}

                {/* Right Action: Language Switcher & Admin Portal */}
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <div className="hidden lg:flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium px-2 py-1 rounded-lg bg-emerald-500/10">
                        <Sparkles className="size-3 text-emerald-600 animate-pulse" />
                        <span>Thuyết minh AI 4 thứ tiếng</span>
                    </div>

                    <LanguageSwitcher />

                    <Link
                        href="/admin/login"
                        className="inline-flex h-8 sm:h-9 items-center justify-center gap-1.5
                            rounded-xl border border-emerald-600/30
                            bg-emerald-600 px-2 sm:px-3 text-xs sm:text-sm font-semibold
                            text-white shadow-xs transition-colors
                            hover:bg-emerald-700
                            focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-emerald-500 focus-visible:ring-offset-2 shrink-0"
                        aria-label="Đăng nhập quản trị"
                        title="Quản trị"
                    >
                        <ShieldCheck className="size-3.5 sm:size-4 shrink-0" />
                        <span className="hidden sm:inline">Quản trị</span>
                    </Link>
                </div>
            </div>
        </header>
    );
}
