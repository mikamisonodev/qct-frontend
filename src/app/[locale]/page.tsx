"use client";

import { useState } from "react";

import { UserHeader } from "@/components/layout/user-header";
import { EmptyMapView } from "@/components/map/empty-map-view";
import { PoiDetailView } from "@/components/poi/poi-detail-view";
import { PoiDropdownSelector } from "@/components/poi/poi-dropdown-selector";
import { PwaRegister } from "@/components/pwa-register";
import { MOCK_POIS, type POI } from "@/lib/mock-data";

export default function HomePage() {
    const [pois] = useState<POI[]>(MOCK_POIS);
    const [selectedPoi, setSelectedPoi] = useState<POI>(MOCK_POIS[0]);
    const [currentTab, setCurrentTab] = useState<"poi" | "map">("poi");
    const [searchQuery, setSearchQuery] = useState<string>("");

    const handleSelectPoi = (poi: POI) => {
        setSelectedPoi(poi);
        setCurrentTab("poi");
    };

    return (
        <div className="min-h-dvh flex flex-col relative text-foreground w-full max-w-full overflow-x-hidden">
            {/* Mountain Panorama Fixed Background - without bg-fixed to avoid mobile WebKit viewport zoom bugs */}
            <div
                className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat pointer-events-none"
                style={{ backgroundImage: "url('/images/ba-den-bg.jpg')" }}
            >
                {/* Subtle overlay gradient to ensure high readability */}
                <div className="absolute inset-0 bg-background/85 dark:bg-background/90 backdrop-blur-[1px]" />
            </div>

            {/* PWA & Service Worker Manager */}
            <PwaRegister />

            {/* Navigation Header with Map & Language Switcher */}
            <UserHeader
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                activeTab={currentTab}
                onTabChange={setCurrentTab}
            />

            {/* Main Content Area */}
            <main className="flex-1 max-w-4xl w-full mx-auto px-3 py-3.5 sm:px-6 sm:py-6 space-y-4 sm:space-y-5">
                {currentTab === "poi" ? (
                    <>
                        {/* 1. Destination Dropdown Selector & Quick Navigation */}
                        <PoiDropdownSelector
                            pois={pois}
                            selectedPoi={selectedPoi}
                            onSelectPoi={setSelectedPoi}
                            onNavigateToMap={() => setCurrentTab("map")}
                        />

                        {/* 2. Detailed POI Information & Multilingual Audio Guide */}
                        <div className="w-full">
                            <PoiDetailView poi={selectedPoi} onSelectNearby={handleSelectPoi} allPois={pois} />
                        </div>
                    </>
                ) : (
                    /* 3. Empty Map View ("Phần map để trống không có gì trong đó") */
                    <EmptyMapView onBackToPoi={() => setCurrentTab("poi")} />
                )}
            </main>
        </div>
    );
}
