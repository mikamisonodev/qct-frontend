"use client";

import { useQuery } from "@tanstack/react-query";
import {
    Layer,
    Map,
    type MapLayerMouseEvent,
    type MapRef,
    Marker,
    type MarkerDragEvent,
    NavigationControl,
    Popup,
    ScaleControl,
    Source,
} from "@vis.gl/react-maplibre";
import { cn } from "cn";
import {
    AlertCircleIcon,
    ArrowLeftIcon,
    CheckIcon,
    CompassIcon,
    CrosshairIcon,
    EyeIcon,
    HeadphonesIcon,
    LanguagesIcon,
    LocateFixedIcon,
    MapPinIcon,
    MapPinOffIcon,
    MousePointerClickIcon,
    NavigationIcon,
    RadarIcon,
    RadioIcon,
    RefreshCwIcon,
    RotateCcwIcon,
    UsersIcon,
    UtensilsIcon,
    XIcon,
} from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";

import { getMenuBannerImage, getMenuById, getMenuRoomJoinedCount, type MenuDetailResponseDto } from "@/api/menu";
import {
    getNearbyPois,
    getPoiAudioUrl,
    getPoiBannerImage,
    getPoiById,
    type PoiDetailResponseDto,
    recordPoiListen,
    type SupportedLanguage,
} from "@/api/poi";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { usePathname, useRouter } from "@/i18n/navigation";

import { type ActiveAudioTrack, NowPlayingBar } from "./now-playing-bar";

interface Coordinates {
    lat: number;
    lng: number;
}

type LocationStatus = "locating" | "granted" | "denied" | "unavailable";

type MenuRoomState = {
    menuId: string;
    eventSource: EventSource;
};

const DEFAULT_COORDINATES: Coordinates = {
    lat: 10.76,
    lng: 106.7,
};

const DEFAULT_RADIUS = 1000;
const DEFAULT_ZOOM = 15.5;
const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

const SUPPORTED_LOCALES = [
    { code: "vi", name: "Tiếng Việt", short: "VI" },
    { code: "en", name: "English", short: "EN" },
    { code: "ja", name: "日本語", short: "JA" },
    { code: "ko", name: "한국어", short: "KO" },
    { code: "zh-CN", name: "简体中文", short: "ZH" },
] as const;

function calculateDistanceMeters(from: Coordinates, to: Coordinates): number {
    const earthRadius = 6371000;
    const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

    const dLat = toRadians(to.lat - from.lat);
    const dLng = toRadians(to.lng - from.lng);
    const lat1 = toRadians(from.lat);
    const lat2 = toRadians(to.lat);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return Math.round(earthRadius * c);
}

function createCircleGeoJson(center: Coordinates, radiusMeters: number, steps = 64) {
    const coordinates: [number, number][] = [];
    const earthRadius = 6371000;
    const latRadians = (center.lat * Math.PI) / 180;
    const lngRadians = (center.lng * Math.PI) / 180;
    const angularDistance = radiusMeters / earthRadius;

    for (let i = 0; i <= steps; i++) {
        const bearing = (i * 2 * Math.PI) / steps;
        const pointLat = Math.asin(
            Math.sin(latRadians) * Math.cos(angularDistance) +
                Math.cos(latRadians) * Math.sin(angularDistance) * Math.cos(bearing),
        );
        const pointLng =
            lngRadians +
            Math.atan2(
                Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latRadians),
                Math.cos(angularDistance) - Math.sin(latRadians) * Math.sin(pointLat),
            );

        coordinates.push([(pointLng * 180) / Math.PI, (pointLat * 180) / Math.PI]);
    }

    return {
        type: "Feature" as const,
        geometry: {
            type: "Polygon" as const,
            coordinates: [coordinates],
        },
        properties: {},
    };
}

function formatCoordinates(coords: Coordinates): string {
    return `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
}

export function HomeExplorer() {
    const t = useTranslations("HomePage");
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const menuId = searchParams.get("menuId");

    const [isPendingLocale, startTransition] = React.useTransition();

    const currentLocaleMeta = React.useMemo(() => {
        return SUPPORTED_LOCALES.find(item => item.code === locale) ?? SUPPORTED_LOCALES[0];
    }, [locale]);

    const handleLanguageChange = React.useCallback(
        (nextLocale: (typeof SUPPORTED_LOCALES)[number]["code"]) => {
            if (nextLocale === locale) {
                return;
            }
            startTransition(() => {
                const query = searchParams.toString();
                const target = query ? `${pathname}?${query}` : pathname;
                router.replace(target, { locale: nextLocale });
            });
        },
        [locale, pathname, searchParams, router],
    );

    const mapRef = React.useRef<MapRef | null>(null);
    const [isMapLoaded, setIsMapLoaded] = React.useState(false);

    const [userCoords, setUserCoords] = React.useState<Coordinates | null>(null);
    const [cursorCoords, setCursorCoords] = React.useState<Coordinates>(DEFAULT_COORDINATES);
    const [dragPreviewCoords, setDragPreviewCoords] = React.useState<Coordinates | null>(null);
    const [isCustomCursor, setIsCustomCursor] = React.useState(false);
    const [locationStatus, setLocationStatus] = React.useState<LocationStatus>("locating");
    const [radius, setRadius] = React.useState<number>(DEFAULT_RADIUS);
    const [searchQuery, setSearchQuery] = React.useState<string>("");
    const [selectedPoiId, setSelectedPoiId] = React.useState<string | null>(null);

    const displayCursorCoords = dragPreviewCoords ?? cursorCoords;

    const centerMapAt = React.useCallback((coords: Coordinates, zoom = DEFAULT_ZOOM) => {
        const { current: mapInstance } = mapRef;
        if (!mapInstance) {
            return;
        }
        mapInstance.flyTo({
            center: [coords.lng, coords.lat],
            zoom,
            duration: 1200,
            essential: true,
        });
    }, []);

    const fetchCurrentLocation = React.useCallback(() => {
        if (typeof window === "undefined" || !("geolocation" in navigator)) {
            queueMicrotask(() => {
                setLocationStatus("unavailable");
            });
            return;
        }

        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                const nextCoords: Coordinates = {
                    lat: latitude,
                    lng: longitude,
                };
                setUserCoords(nextCoords);
                setCursorCoords(nextCoords);
                setDragPreviewCoords(null);
                setIsCustomCursor(false);
                setLocationStatus("granted");
                centerMapAt(nextCoords, DEFAULT_ZOOM);
            },
            error => {
                if (error.code === error.PERMISSION_DENIED) {
                    setLocationStatus("denied");
                } else {
                    setLocationStatus("unavailable");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 30000,
            },
        );
    }, [centerMapAt]);

    const handleRequestLocation = React.useCallback(() => {
        if (userCoords) {
            setCursorCoords(userCoords);
            setDragPreviewCoords(null);
            setIsCustomCursor(false);
            centerMapAt(userCoords, DEFAULT_ZOOM);
        }
        setLocationStatus("locating");
        fetchCurrentLocation();
    }, [userCoords, centerMapAt, fetchCurrentLocation]);

    React.useEffect(() => {
        fetchCurrentLocation();
    }, [fetchCurrentLocation]);

    React.useEffect(() => {
        if (isMapLoaded && userCoords && !isCustomCursor && !menuId) {
            centerMapAt(userCoords, DEFAULT_ZOOM);
        }
    }, [isMapLoaded, userCoords, isCustomCursor, menuId, centerMapAt]);

    const handleMapClick = React.useCallback((event: MapLayerMouseEvent) => {
        const { lat, lng } = event.lngLat;
        const nextCoords: Coordinates = { lat, lng };
        setCursorCoords(nextCoords);
        setDragPreviewCoords(null);
        setIsCustomCursor(true);
        setSelectedPoiId(null);
    }, []);

    const handleCursorDragStart = React.useCallback((event: MarkerDragEvent) => {
        const { lat, lng } = event.lngLat;
        setDragPreviewCoords({ lat, lng });
        setSelectedPoiId(null);
    }, []);

    const handleCursorDrag = React.useCallback((event: MarkerDragEvent) => {
        const { lat, lng } = event.lngLat;
        setDragPreviewCoords({ lat, lng });
    }, []);

    const handleCursorDragEnd = React.useCallback((event: MarkerDragEvent) => {
        const { lat, lng } = event.lngLat;
        const nextCoords: Coordinates = { lat, lng };
        setDragPreviewCoords(null);
        setCursorCoords(nextCoords);
        setIsCustomCursor(true);
    }, []);

    const circleGeoJson = React.useMemo(
        () => createCircleGeoJson(displayCursorCoords, radius),
        [displayCursorCoords, radius],
    );

    // Nearby POIs query (active when no menuId is selected)
    const {
        data: nearbyPois = [],
        isLoading: isPoisLoading,
        isError: isPoisError,
        isFetching: isPoisFetching,
        refetch: refetchPois,
    } = useQuery({
        queryKey: ["pois", "nearby", cursorCoords.lat, cursorCoords.lng, radius],
        queryFn: () =>
            getNearbyPois({
                lat: cursorCoords.lat,
                lng: cursorCoords.lng,
                radius,
            }),
        enabled: !menuId,
    });

    // Menu Query (when menuId is present in querystring)
    const {
        data: focusedMenu,
        isLoading: isMenuLoading,
        isError: isMenuError,
    } = useQuery<MenuDetailResponseDto>({
        queryKey: ["menu", menuId],
        queryFn: () => getMenuById(menuId!),
        enabled: Boolean(menuId),
    });

    // Fetch full details of all POIs that the menu points to
    const { data: menuPois = [], isLoading: isMenuPoisLoading } = useQuery<PoiDetailResponseDto[]>({
        queryKey: ["menu", menuId, "pois", focusedMenu?.pois?.map(p => p.id)],
        queryFn: async () => {
            if (!focusedMenu?.pois || focusedMenu.pois.length === 0) {
                return [];
            }
            const results = await Promise.allSettled(focusedMenu.pois.map(item => getPoiById(item.id)));
            return results
                .filter((r): r is PromiseFulfilledResult<PoiDetailResponseDto> => r.status === "fulfilled")
                .map(r => r.value);
        },
        enabled: Boolean(focusedMenu?.pois && focusedMenu.pois.length > 0),
    });

    // Room state (the open SSE connection is the source of truth) & live count
    const [roomState, setRoomState] = React.useState<MenuRoomState | null>(null);
    const [liveStreamRoomCount, setLiveStreamRoomCount] = React.useState<number | null>(null);

    const isRoomJoined = Boolean(menuId && roomState?.menuId === menuId);

    const { data: initialRoomData } = useQuery({
        queryKey: ["menu", menuId, "room-count"],
        queryFn: () => getMenuRoomJoinedCount(menuId!),
        enabled: Boolean(menuId),
    });

    const roomCount = liveStreamRoomCount ?? initialRoomData?.joinedCount ?? null;

    const handleToggleRoomJoined = React.useCallback(() => {
        if (!menuId) return;

        // Leaving the room: close its EventSource, which also marks the room as not joined
        if (roomState?.menuId === menuId) {
            roomState.eventSource.close();
            setRoomState(null);
            return;
        }

        // Switching rooms: drop the previous connection first
        roomState?.eventSource.close();
        setLiveStreamRoomCount(null);

        const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
        if (!apiBase) {
            setRoomState(null);
            return;
        }

        const eventSource = new EventSource(`${apiBase}/menu/${menuId}/room`, {
            withCredentials: true,
        });

        setRoomState({ menuId, eventSource });
    }, [menuId, roomState]);

    // Live Geolocation Watching when joined room
    React.useEffect(() => {
        if (!isRoomJoined) {
            return;
        }

        if (typeof window === "undefined" || !("geolocation" in navigator)) {
            return;
        }

        const watchId = navigator.geolocation.watchPosition(
            position => {
                const nextCoords: Coordinates = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };
                setUserCoords(nextCoords);
            },
            error => {
                console.warn("Geolocation watchPosition error:", error);
            },
            {
                enableHighAccuracy: true,
                maximumAge: 2000,
                timeout: 10000,
            },
        );

        return () => {
            navigator.geolocation.clearWatch(watchId);
        };
    }, [isRoomJoined]);

    // Audio Player State
    const [activeTrack, setActiveTrack] = React.useState<ActiveAudioTrack | null>(null);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [currentTime, setCurrentTime] = React.useState(0);
    const [duration, setDuration] = React.useState(0);
    const [isMuted, setIsMuted] = React.useState(false);
    const [userManuallyPausedPoiId, setUserManuallyPausedPoiId] = React.useState<string | null>(null);

    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    // Effective position to evaluate geofence (supports custom cursor dragging for testing or real GPS)
    const effectivePosition = isCustomCursor ? displayCursorCoords : (userCoords ?? displayCursorCoords);

    // POIs in current menu within user geofence
    const matchingPoisInGeofence = React.useMemo(() => {
        if (!isRoomJoined || !effectivePosition || menuPois.length === 0) {
            return [];
        }

        const matches: {
            poi: PoiDetailResponseDto;
            distance: number;
            fenceRadius: number;
            priority: number;
        }[] = [];

        for (const poi of menuPois) {
            if (!poi.location) continue;
            const distance = calculateDistanceMeters(effectivePosition, {
                lat: poi.location.y,
                lng: poi.location.x,
            });
            const fenceRadius =
                typeof poi.geofenceRadius === "number" && poi.geofenceRadius > 0 ? poi.geofenceRadius : 30;
            if (distance <= fenceRadius) {
                matches.push({
                    poi,
                    distance,
                    fenceRadius,
                    priority: poi.audioPriority ?? 0,
                });
            }
        }

        // Sort by audioPriority descending (highest priority first); if tied, closer distance first
        matches.sort((a, b) => {
            if (b.priority !== a.priority) {
                return b.priority - a.priority;
            }
            return a.distance - b.distance;
        });

        return matches;
    }, [isRoomJoined, effectivePosition, menuPois]);

    const activeGeofenceMatch = matchingPoisInGeofence[0] ?? null;

    const playPoiAudio = React.useCallback(
        (poi: PoiDetailResponseDto, distance?: number, fenceRadius?: number) => {
            const loc = poi.localizations?.find(l => l.language === locale) ?? poi.localizations?.[0];
            const targetLang = (loc?.language as SupportedLanguage) ?? (locale as SupportedLanguage);
            const audioUrl = getPoiAudioUrl(poi.id, targetLang, loc?.audioPath);
            const calculatedRadius =
                fenceRadius ??
                (typeof poi.geofenceRadius === "number" && poi.geofenceRadius > 0 ? poi.geofenceRadius : 30);

            setActiveTrack({
                poiId: poi.id,
                poiName: poi.name,
                language: targetLang,
                audioUrl,
                audioPriority: poi.audioPriority ?? 0,
                geofenceRadius: calculatedRadius,
                distanceMeters: distance,
                isInsideGeofence: true,
            });

            if (audioRef.current) {
                audioRef.current.src = audioUrl;
                audioRef.current.currentTime = 0;
                audioRef.current
                    .play()
                    .then(() => setIsPlaying(true))
                    .catch(err => {
                        console.warn("Auto-play error:", err);
                        setIsPlaying(false);
                    });
            }

            recordPoiListen(poi.id, targetLang).catch(() => {
                // ignore tracking error
            });
        },
        [locale],
    );

    // Trigger audio playback according to geofence & audioPriority
    React.useEffect(() => {
        if (!isRoomJoined) {
            if (activeTrack) {
                queueMicrotask(() => {
                    audioRef.current?.pause();
                    setIsPlaying(false);
                    setActiveTrack(null);
                });
            }
            return;
        }

        if (!activeGeofenceMatch) {
            if (activeTrack && activeTrack.isInsideGeofence) {
                queueMicrotask(() => {
                    setActiveTrack(prev => (prev ? { ...prev, isInsideGeofence: false } : null));
                });
            }
            return;
        }

        const { poi, distance, fenceRadius } = activeGeofenceMatch;

        // If user manually paused this specific POI, don't restart playback automatically while in same POI
        if (userManuallyPausedPoiId === poi.id) {
            queueMicrotask(() => {
                setActiveTrack(prev => (prev ? { ...prev, distanceMeters: distance, isInsideGeofence: true } : null));
            });
            return;
        }

        // Check if we entered a new POI
        if (activeTrack?.poiId !== poi.id) {
            queueMicrotask(() => {
                playPoiAudio(poi, distance, fenceRadius);
            });
        } else {
            queueMicrotask(() => {
                setActiveTrack(prev =>
                    prev
                        ? {
                              ...prev,
                              distanceMeters: distance,
                              isInsideGeofence: true,
                          }
                        : null,
                );
            });
        }
    }, [isRoomJoined, activeGeofenceMatch, activeTrack, userManuallyPausedPoiId, playPoiAudio]);

    const handleTogglePlay = React.useCallback(() => {
        const audio = audioRef.current;
        if (!audio || !activeTrack) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
            setUserManuallyPausedPoiId(activeTrack.poiId);
        } else {
            setUserManuallyPausedPoiId(null);
            audio
                .play()
                .then(() => setIsPlaying(true))
                .catch(err => console.warn("Audio play error:", err));
        }
    }, [isPlaying, activeTrack]);

    const handleSeek = React.useCallback((seconds: number) => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.currentTime = seconds;
        setCurrentTime(seconds);
    }, []);

    const handleSkip = React.useCallback((deltaSeconds: number) => {
        const audio = audioRef.current;
        if (!audio) return;
        const target = Math.max(0, Math.min(audio.duration || 0, audio.currentTime + deltaSeconds));
        audio.currentTime = target;
        setCurrentTime(target);
    }, []);

    const handleToggleMute = React.useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.muted = !isMuted;
        setIsMuted(!isMuted);
    }, [isMuted]);

    const handleClosePlayer = React.useCallback(() => {
        const audio = audioRef.current;
        if (audio) {
            audio.pause();
        }
        setIsPlaying(false);
        setActiveTrack(null);
        if (activeTrack) {
            setUserManuallyPausedPoiId(activeTrack.poiId);
        }
    }, [activeTrack]);

    const handlePlayPoiAudioManually = React.useCallback(
        (poi: PoiDetailResponseDto) => {
            const distance =
                effectivePosition && poi.location
                    ? calculateDistanceMeters(effectivePosition, { lat: poi.location.y, lng: poi.location.x })
                    : undefined;
            const fenceRadius =
                typeof poi.geofenceRadius === "number" && poi.geofenceRadius > 0 ? poi.geofenceRadius : 30;

            setUserManuallyPausedPoiId(null);
            playPoiAudio(poi, distance, fenceRadius);
        },
        [effectivePosition, playPoiAudio],
    );

    // FeatureCollection for Menu POIs Geofences on map
    const menuGeofencesGeoJson = React.useMemo(() => {
        if (!isRoomJoined || menuPois.length === 0) {
            return null;
        }

        const features = menuPois
            .filter(p => Boolean(p.location))
            .map(poi => {
                const fenceRadius =
                    typeof poi.geofenceRadius === "number" && poi.geofenceRadius > 0 ? poi.geofenceRadius : 30;
                const feature = createCircleGeoJson({ lat: poi.location.y, lng: poi.location.x }, fenceRadius, 48);
                const isInside = matchingPoisInGeofence.some(m => m.poi.id === poi.id);
                const isActive = activeTrack?.poiId === poi.id && isPlaying;
                return {
                    ...feature,
                    properties: {
                        poiId: poi.id,
                        radius: fenceRadius,
                        isInside,
                        isActive,
                    },
                };
            });

        return {
            type: "FeatureCollection" as const,
            features,
        };
    }, [isRoomJoined, menuPois, matchingPoisInGeofence, activeTrack, isPlaying]);

    // SSE connection for menu room events (the connection itself is held in room state)
    React.useEffect(() => {
        if (!roomState) {
            return;
        }

        const { eventSource } = roomState;

        const handleMessage = (event: MessageEvent) => {
            try {
                const data = JSON.parse(event.data);
                if (typeof data.joinedCount === "number") {
                    setLiveStreamRoomCount(data.joinedCount);
                }
            } catch {
                // ignore
            }
        };

        eventSource.addEventListener("message", handleMessage);

        return () => {
            eventSource.removeEventListener("message", handleMessage);
        };
    }, [roomState]);

    // Leave the room when navigating to another menu
    React.useEffect(() => {
        if (!roomState || !menuId || roomState.menuId === menuId) {
            return;
        }

        roomState.eventSource.close();
        queueMicrotask(() => setRoomState(null));
    }, [menuId, roomState]);

    // Close the room connection when the component unmounts
    React.useEffect(() => {
        return () => {
            roomState?.eventSource.close();
        };
    }, [roomState]);

    // Auto-fit map to menu POIs when viewing a menu
    React.useEffect(() => {
        if (!isMapLoaded || !mapRef.current || !focusedMenu || menuPois.length === 0) {
            return;
        }

        if (menuPois.length === 1 && menuPois[0].location) {
            centerMapAt({ lat: menuPois[0].location.y, lng: menuPois[0].location.x }, 16);
        } else if (menuPois.length > 1) {
            let minLng = Infinity;
            let maxLng = -Infinity;
            let minLat = Infinity;
            let maxLat = -Infinity;

            for (const poi of menuPois) {
                if (poi.location) {
                    minLng = Math.min(minLng, poi.location.x);
                    maxLng = Math.max(maxLng, poi.location.x);
                    minLat = Math.min(minLat, poi.location.y);
                    maxLat = Math.max(maxLat, poi.location.y);
                }
            }

            if (minLng !== Infinity && maxLng !== -Infinity) {
                mapRef.current.fitBounds(
                    [
                        [minLng, minLat],
                        [maxLng, maxLat],
                    ],
                    {
                        padding: { top: 80, bottom: 80, left: 360, right: 80 },
                        duration: 1200,
                    },
                );
            }
        }
    }, [isMapLoaded, focusedMenu, menuPois, centerMapAt]);

    const handleClearMenu = React.useCallback(() => {
        roomState?.eventSource.close();
        setRoomState(null);
        setLiveStreamRoomCount(null);
        const nextParams = new URLSearchParams(searchParams.toString());
        nextParams.delete("menuId");
        const qs = nextParams.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname);
    }, [roomState, searchParams, router, pathname]);

    const handleSelectMenu = React.useCallback(
        (targetMenuId: string) => {
            const nextParams = new URLSearchParams(searchParams.toString());
            nextParams.set("menuId", targetMenuId);
            router.replace(`${pathname}?${nextParams.toString()}`);
        },
        [searchParams, router, pathname],
    );

    const focusedMenuDescription = React.useMemo(() => {
        if (!focusedMenu) {
            return "";
        }
        const matched = focusedMenu.localizations?.find(l => l.language === locale);
        return matched?.description || focusedMenu.description || "";
    }, [focusedMenu, locale]);

    const poisWithDistance = React.useMemo(() => {
        return nearbyPois
            .map(poi => {
                const { x, y } = poi.location;
                const distanceMeters = calculateDistanceMeters(displayCursorCoords, {
                    lat: y,
                    lng: x,
                });
                return {
                    poi,
                    distanceMeters,
                };
            })
            .sort((a, b) => a.distanceMeters - b.distanceMeters);
    }, [nearbyPois, displayCursorCoords]);

    const filteredPois = React.useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLowerCase();
        if (!normalizedQuery) {
            return poisWithDistance;
        }

        return poisWithDistance.filter(({ poi }) => {
            const matchesName = poi.name.toLowerCase().includes(normalizedQuery);
            const matchesDescription = poi.description?.toLowerCase().includes(normalizedQuery) ?? false;
            const matchesMenuName = poi.menu?.name.toLowerCase().includes(normalizedQuery) ?? false;
            const matchesMenuAddress = poi.menu?.address.toLowerCase().includes(normalizedQuery) ?? false;

            return matchesName || matchesDescription || matchesMenuName || matchesMenuAddress;
        });
    }, [poisWithDistance, searchQuery]);

    const selectedPoiEntry = React.useMemo(() => {
        if (!selectedPoiId) {
            return null;
        }
        if (menuId && menuPois.length > 0) {
            const foundMenuPoi = menuPois.find(p => p.id === selectedPoiId);
            if (foundMenuPoi) {
                const dist = calculateDistanceMeters(displayCursorCoords, {
                    lat: foundMenuPoi.location.y,
                    lng: foundMenuPoi.location.x,
                });
                return { poi: foundMenuPoi, distanceMeters: dist };
            }
        }
        return poisWithDistance.find(({ poi }) => poi.id === selectedPoiId) ?? null;
    }, [poisWithDistance, selectedPoiId, menuId, menuPois, displayCursorCoords]);

    const formatDistance = React.useCallback(
        (meters: number) => {
            if (meters >= 1000) {
                return t("kilometers", { count: (meters / 1000).toFixed(1) });
            }
            return t("meters", { count: meters });
        },
        [t],
    );

    const handleSelectPoi = React.useCallback(
        (poi: { id: string; location?: { x: number; y: number } }) => {
            setSelectedPoiId(poi.id);
            if (poi.location) {
                centerMapAt({ lat: poi.location.y, lng: poi.location.x }, 17);
            }
        },
        [centerMapAt],
    );

    const handleResetFilters = React.useCallback(() => {
        setSearchQuery("");
        setRadius(DEFAULT_RADIUS);
    }, []);

    return (
        <SidebarProvider className="h-dvh w-screen overflow-hidden">
            <Sidebar collapsible="offcanvas">
                <SidebarHeader className="gap-3 p-3">
                    {menuId ? (
                        <div className="flex items-center justify-between gap-2">
                            <Button variant="ghost" size="sm" onClick={handleClearMenu} className="-ml-1 gap-1 text-xs">
                                <ArrowLeftIcon data-icon="inline-start" />
                                <span>{t("backToExplore")}</span>
                            </Button>
                            <Badge variant="secondary">{t("viewingMenu")}</Badge>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex min-w-0 flex-col gap-0.5">
                                    <div className="flex items-center gap-1.5">
                                        <CompassIcon className="size-4 shrink-0 text-primary" />
                                        <h1 className="truncate font-heading text-sm font-semibold">{t("title")}</h1>
                                    </div>
                                    <p className="truncate text-xs text-muted-foreground">{t("subtitle")}</p>
                                </div>
                                <Badge variant="secondary">{t("nearbyCount", { count: filteredPois.length })}</Badge>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1 justify-start truncate"
                                    disabled={locationStatus === "locating"}
                                    onClick={handleRequestLocation}
                                >
                                    {locationStatus === "locating" ? (
                                        <Spinner data-icon="inline-start" />
                                    ) : isCustomCursor ? (
                                        <CrosshairIcon data-icon="inline-start" />
                                    ) : (
                                        <LocateFixedIcon data-icon="inline-start" />
                                    )}
                                    <span className="truncate">
                                        {locationStatus === "locating"
                                            ? t("locating")
                                            : isCustomCursor
                                              ? t("cursorCustom")
                                              : locationStatus === "granted"
                                                ? t("locationGranted")
                                                : t("locationFallback")}
                                    </span>
                                </Button>

                                <Tooltip>
                                    <TooltipTrigger
                                        render={
                                            <Button
                                                variant="outline"
                                                size="icon-sm"
                                                disabled={isPoisFetching}
                                                onClick={() => refetchPois()}
                                                aria-label={t("refresh")}
                                            />
                                        }
                                    >
                                        {isPoisFetching ? <Spinner /> : <RefreshCwIcon />}
                                    </TooltipTrigger>
                                    <TooltipContent side="bottom">{t("refresh")}</TooltipContent>
                                </Tooltip>
                            </div>

                            <div className="flex flex-col gap-1.5 rounded-lg border bg-muted/40 p-2.5">
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 text-xs font-medium">
                                        <CrosshairIcon className="size-3.5 shrink-0 text-primary" />
                                        <span>{t("cursorLabel")}</span>
                                    </div>
                                    <Badge variant="outline" className="font-mono">
                                        {formatCoordinates(displayCursorCoords)}
                                    </Badge>
                                </div>
                                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <MousePointerClickIcon className="size-3 shrink-0" />
                                    <span className="truncate">{t("cursorHint")}</span>
                                </p>
                                <div className="flex items-center gap-1.5 pt-0.5">
                                    <Button
                                        variant="secondary"
                                        size="xs"
                                        className="flex-1"
                                        onClick={() => centerMapAt(displayCursorCoords, DEFAULT_ZOOM)}
                                    >
                                        <CrosshairIcon data-icon="inline-start" />
                                        {t("centerCursor")}
                                    </Button>
                                    {isCustomCursor && (
                                        <Button
                                            variant="outline"
                                            size="xs"
                                            className="flex-1"
                                            onClick={handleRequestLocation}
                                        >
                                            <LocateFixedIcon data-icon="inline-start" />
                                            {t("resetToMyLocation")}
                                        </Button>
                                    )}
                                </div>
                            </div>

                            <SidebarInput
                                value={searchQuery}
                                onChange={event => setSearchQuery(event.target.value)}
                                placeholder={t("searchPlaceholder")}
                            />

                            <div className="flex flex-col gap-2 rounded-lg bg-muted/50 p-2.5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-medium text-muted-foreground">
                                        {t("radiusLabel")}
                                    </span>
                                    <Badge variant="outline">{formatDistance(radius)}</Badge>
                                </div>
                                <Slider
                                    value={[radius]}
                                    min={200}
                                    max={5000}
                                    step={100}
                                    onValueChange={value => {
                                        const nextValue = Array.isArray(value) ? value[0] : value;
                                        if (typeof nextValue === "number") {
                                            setRadius(nextValue);
                                        }
                                    }}
                                />
                            </div>
                        </>
                    )}
                </SidebarHeader>

                <SidebarSeparator />

                <SidebarContent>
                    <ScrollArea className="h-full flex-1">
                        {menuId ? (
                            // MENU DETAIL & ASSOCIATED POIS VIEW
                            <div className="flex flex-col gap-3 p-3">
                                {isMenuLoading ? (
                                    <div className="flex flex-col gap-2.5">
                                        <Card size="sm">
                                            <Skeleton className="aspect-video w-full rounded-t-xl" />
                                            <CardHeader className="gap-2">
                                                <Skeleton className="h-5 w-2/3" />
                                                <Skeleton className="h-3 w-full" />
                                                <Skeleton className="h-3 w-4/5" />
                                            </CardHeader>
                                        </Card>
                                        <Skeleton className="h-8 w-full" />
                                    </div>
                                ) : isMenuError || !focusedMenu ? (
                                    <Alert variant="destructive">
                                        <AlertCircleIcon />
                                        <AlertTitle>{t("menuNotFound")}</AlertTitle>
                                        <AlertDescription>{t("menuNotFoundDesc")}</AlertDescription>
                                        <AlertAction>
                                            <Button variant="outline" size="xs" onClick={handleClearMenu}>
                                                {t("backToExplore")}
                                            </Button>
                                        </AlertAction>
                                    </Alert>
                                ) : (
                                    <>
                                        {/* Featured Menu Card */}
                                        <Card size="sm" className="overflow-hidden border shadow-sm">
                                            {focusedMenu.image && (
                                                <Image
                                                    src={getMenuBannerImage(focusedMenu.image)}
                                                    alt={focusedMenu.name}
                                                    width={320}
                                                    height={160}
                                                    unoptimized
                                                    className="aspect-video w-full object-cover"
                                                />
                                            )}
                                            <CardHeader className="gap-1.5">
                                                <div className="flex items-start justify-between gap-2">
                                                    <CardTitle className="text-base font-semibold">
                                                        {focusedMenu.name}
                                                    </CardTitle>
                                                    <Badge variant="secondary">
                                                        <EyeIcon data-icon="inline-start" />
                                                        {t("visits", { count: focusedMenu.visitCount })}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <MapPinIcon className="size-3.5 shrink-0" />
                                                    <span className="truncate">{focusedMenu.address}</span>
                                                </div>
                                                {focusedMenuDescription && (
                                                    <CardDescription className="pt-1 text-xs text-foreground/80">
                                                        {focusedMenuDescription}
                                                    </CardDescription>
                                                )}
                                            </CardHeader>

                                            <CardContent className="pt-0">
                                                <div className="flex flex-col gap-2">
                                                    <Button
                                                        variant={isRoomJoined ? "secondary" : "default"}
                                                        className="w-full justify-between"
                                                        onClick={handleToggleRoomJoined}
                                                    >
                                                        <div className="flex items-center gap-1.5">
                                                            <RadioIcon
                                                                data-icon="inline-start"
                                                                className={
                                                                    isRoomJoined ? "animate-pulse text-green-500" : ""
                                                                }
                                                            />
                                                            <span>
                                                                {isRoomJoined ? t("joinedRoom") : t("joinRoom")}
                                                            </span>
                                                        </div>
                                                        {typeof roomCount === "number" && (
                                                            <Badge variant="outline" className="font-mono">
                                                                <UsersIcon
                                                                    className={
                                                                        isRoomJoined ? "text-black" : "text-white"
                                                                    }
                                                                    data-icon="inline-start"
                                                                />
                                                                <span
                                                                    className={
                                                                        isRoomJoined ? "text-black" : "text-white"
                                                                    }
                                                                >
                                                                    {roomCount}
                                                                </span>
                                                            </Badge>
                                                        )}
                                                    </Button>
                                                    {isRoomJoined && (
                                                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                            <span className="size-2 rounded-full bg-green-500" />
                                                            <span>
                                                                {t("roomParticipants", { count: roomCount ?? 1 })}
                                                            </span>
                                                        </p>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Associated POIs Section */}
                                        <div className="flex items-center justify-between gap-2 pt-2">
                                            <div className="flex flex-col gap-0.5">
                                                <h2 className="text-xs font-semibold tracking-tight uppercase text-muted-foreground">
                                                    {t("menuPoisTitle")}
                                                </h2>
                                                <span className="text-xs text-muted-foreground">
                                                    {t("menuPoisSubtitle", { count: focusedMenu.pois.length })}
                                                </span>
                                            </div>
                                            <Badge variant="outline">{focusedMenu.pois.length}</Badge>
                                        </div>

                                        {isMenuPoisLoading ? (
                                            <div className="flex flex-col gap-2.5">
                                                {Array.from({ length: 3 }, (_, index) => (
                                                    <Card key={index} size="sm">
                                                        <CardHeader>
                                                            <Skeleton className="h-4 w-2/3" />
                                                            <Skeleton className="h-3 w-full" />
                                                        </CardHeader>
                                                    </Card>
                                                ))}
                                            </div>
                                        ) : menuPois.length === 0 && focusedMenu.pois.length === 0 ? (
                                            <Empty className="border">
                                                <EmptyHeader>
                                                    <EmptyMedia variant="icon">
                                                        <MapPinOffIcon />
                                                    </EmptyMedia>
                                                    <EmptyTitle>{t("emptyTitle")}</EmptyTitle>
                                                    <EmptyDescription>{t("emptyDescription")}</EmptyDescription>
                                                </EmptyHeader>
                                            </Empty>
                                        ) : (
                                            (menuPois.length > 0 ? menuPois : focusedMenu.pois).map((poiItem: any) => {
                                                const isSelected = poiItem.id === selectedPoiId;
                                                const isPlayingThis = activeTrack?.poiId === poiItem.id && isPlaying;
                                                const isInsideThis = matchingPoisInGeofence.some(
                                                    m => m.poi.id === poiItem.id,
                                                );
                                                const coverImage = poiItem.images?.[0]
                                                    ? getPoiBannerImage(poiItem.images[0])
                                                    : null;

                                                return (
                                                    <Card
                                                        key={poiItem.id}
                                                        size="sm"
                                                        onClick={() => handleSelectPoi(poiItem)}
                                                        className={cn(
                                                            "cursor-pointer transition-shadow hover:shadow-sm",
                                                            isSelected && "ring-2 ring-primary",
                                                            isPlayingThis && "border-primary ring-1 ring-primary",
                                                        )}
                                                    >
                                                        {coverImage && (
                                                            <Image
                                                                src={coverImage}
                                                                alt={poiItem.name}
                                                                width={320}
                                                                height={160}
                                                                unoptimized
                                                                className="aspect-video w-full object-cover"
                                                            />
                                                        )}
                                                        <CardHeader>
                                                            <div className="flex items-start justify-between gap-2">
                                                                <CardTitle className="truncate">
                                                                    {poiItem.name}
                                                                </CardTitle>
                                                                {isPlayingThis && (
                                                                    <Badge
                                                                        variant="default"
                                                                        className="shrink-0 gap-1 animate-pulse"
                                                                    >
                                                                        <HeadphonesIcon data-icon="inline-start" />
                                                                        {t("nowPlaying")}
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            {poiItem.description && (
                                                                <CardDescription className="line-clamp-2">
                                                                    {poiItem.description}
                                                                </CardDescription>
                                                            )}
                                                        </CardHeader>
                                                        <CardContent className="flex flex-wrap items-center gap-1.5 pt-0">
                                                            <Badge variant="outline">
                                                                <EyeIcon data-icon="inline-start" />
                                                                {t("visits", { count: poiItem.visitCount })}
                                                            </Badge>
                                                            {poiItem.geofenceRadius && (
                                                                <Badge variant="outline">
                                                                    <RadarIcon data-icon="inline-start" />
                                                                    {t("geofence", {
                                                                        radius: poiItem.geofenceRadius,
                                                                    })}
                                                                </Badge>
                                                            )}
                                                            {typeof poiItem.audioPriority === "number" && (
                                                                <Badge variant="outline">
                                                                    {t("audioPriority", {
                                                                        priority: poiItem.audioPriority,
                                                                    })}
                                                                </Badge>
                                                            )}
                                                            {isInsideThis && !isPlayingThis && (
                                                                <Badge variant="secondary" className="gap-1">
                                                                    <RadioIcon data-icon="inline-start" />
                                                                    {t("geofenceActive", {
                                                                        distance: Math.round(
                                                                            activeGeofenceMatch?.distance ?? 0,
                                                                        ),
                                                                    })}
                                                                </Badge>
                                                            )}
                                                        </CardContent>
                                                        <CardFooter className="justify-between">
                                                            <Button
                                                                variant={isPlayingThis ? "secondary" : "outline"}
                                                                size="xs"
                                                                onClick={event => {
                                                                    event.stopPropagation();
                                                                    if (isPlayingThis) {
                                                                        handleTogglePlay();
                                                                    } else {
                                                                        handlePlayPoiAudioManually(poiItem);
                                                                    }
                                                                }}
                                                            >
                                                                <HeadphonesIcon data-icon="inline-start" />
                                                                {isPlayingThis ? t("pauseAudio") : t("playAudio")}
                                                            </Button>
                                                            <Button
                                                                variant={isSelected ? "default" : "ghost"}
                                                                size="xs"
                                                                onClick={event => {
                                                                    event.stopPropagation();
                                                                    handleSelectPoi(poiItem);
                                                                }}
                                                            >
                                                                <NavigationIcon data-icon="inline-start" />
                                                                {t("focusOnMap")}
                                                            </Button>
                                                        </CardFooter>
                                                    </Card>
                                                );
                                            })
                                        )}
                                    </>
                                )}
                            </div>
                        ) : (
                            // REGULAR NEARBY POIS LIST
                            <div className="flex flex-col gap-2.5 p-3">
                                {(locationStatus === "denied" || locationStatus === "unavailable") && (
                                    <Alert variant="destructive">
                                        <AlertCircleIcon />
                                        <AlertTitle>{t("locationErrorTitle")}</AlertTitle>
                                        <AlertDescription>
                                            {locationStatus === "denied"
                                                ? t("locationPermissionDenied")
                                                : t("locationUnavailable")}
                                        </AlertDescription>
                                        <AlertAction>
                                            <Button variant="outline" size="xs" onClick={handleRequestLocation}>
                                                {t("retryLocation")}
                                            </Button>
                                        </AlertAction>
                                    </Alert>
                                )}

                                {isPoisError && (
                                    <Alert variant="destructive">
                                        <AlertCircleIcon />
                                        <AlertTitle>{t("apiErrorTitle")}</AlertTitle>
                                        <AlertDescription>{t("apiErrorDescription")}</AlertDescription>
                                        <AlertAction>
                                            <Button variant="outline" size="xs" onClick={() => refetchPois()}>
                                                {t("retryLocation")}
                                            </Button>
                                        </AlertAction>
                                    </Alert>
                                )}

                                {isPoisLoading ? (
                                    <div className="flex flex-col gap-2.5">
                                        {Array.from({ length: 4 }, (_, index) => (
                                            <Card key={index} size="sm">
                                                <CardHeader>
                                                    <Skeleton className="h-4 w-2/3" />
                                                    <Skeleton className="h-3 w-full" />
                                                </CardHeader>
                                                <CardContent className="flex flex-col gap-2">
                                                    <Skeleton className="h-3 w-3/4" />
                                                    <div className="flex gap-1.5">
                                                        <Skeleton className="h-5 w-16 rounded-full" />
                                                        <Skeleton className="h-5 w-16 rounded-full" />
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                ) : filteredPois.length === 0 ? (
                                    <Empty className="border">
                                        <EmptyHeader>
                                            <EmptyMedia variant="icon">
                                                <MapPinOffIcon />
                                            </EmptyMedia>
                                            <EmptyTitle>{t("emptyTitle")}</EmptyTitle>
                                            <EmptyDescription>{t("emptyDescription")}</EmptyDescription>
                                        </EmptyHeader>
                                        <EmptyContent>
                                            <Button variant="outline" size="sm" onClick={handleResetFilters}>
                                                <RotateCcwIcon data-icon="inline-start" />
                                                {t("resetFilters")}
                                            </Button>
                                        </EmptyContent>
                                    </Empty>
                                ) : (
                                    filteredPois.map(({ poi, distanceMeters }) => {
                                        const isSelected = poi.id === selectedPoiId;
                                        const coverImageUrl = getPoiBannerImage(poi.images[0]);

                                        return (
                                            <Card
                                                key={poi.id}
                                                size="sm"
                                                onClick={() => handleSelectPoi(poi)}
                                                className={cn(
                                                    "cursor-pointer transition-shadow hover:shadow-sm",
                                                    isSelected && "ring-2 ring-primary",
                                                )}
                                            >
                                                {coverImageUrl && (
                                                    <Image
                                                        src={coverImageUrl}
                                                        alt={poi.name}
                                                        width={320}
                                                        height={180}
                                                        unoptimized
                                                        className="aspect-video w-full object-cover"
                                                    />
                                                )}

                                                <CardHeader>
                                                    <CardTitle className="truncate">{poi.name}</CardTitle>
                                                    <CardAction>
                                                        <Badge variant={isSelected ? "default" : "secondary"}>
                                                            {formatDistance(distanceMeters)}
                                                        </Badge>
                                                    </CardAction>
                                                    {poi.description && (
                                                        <CardDescription className="line-clamp-2">
                                                            {poi.description}
                                                        </CardDescription>
                                                    )}
                                                </CardHeader>

                                                <CardContent className="flex flex-col gap-2">
                                                    {poi.menu && (
                                                        <div
                                                            role="button"
                                                            tabIndex={0}
                                                            onClick={event => {
                                                                event.stopPropagation();
                                                                if (poi.menu?.id) {
                                                                    handleSelectMenu(poi.menu.id);
                                                                }
                                                            }}
                                                            className="flex cursor-pointer flex-col gap-1 rounded-lg border border-transparent bg-muted/60 p-2 transition-colors hover:border-border hover:bg-muted"
                                                        >
                                                            <div className="flex items-center justify-between gap-1.5 text-xs font-medium">
                                                                <div className="flex min-w-0 items-center gap-1.5 truncate">
                                                                    <UtensilsIcon className="size-3.5 shrink-0 text-muted-foreground" />
                                                                    <span className="truncate">{poi.menu.name}</span>
                                                                </div>
                                                                <Badge variant="outline" className="text-[10px]">
                                                                    {t("menuLabel")}
                                                                </Badge>
                                                            </div>
                                                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                                <MapPinIcon className="size-3.5 shrink-0" />
                                                                <span className="truncate">{poi.menu.address}</span>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div className="flex flex-wrap items-center gap-1.5">
                                                        <Badge variant="outline">
                                                            <EyeIcon data-icon="inline-start" />
                                                            {t("visits", { count: poi.visitCount })}
                                                        </Badge>
                                                        <Badge variant="outline">
                                                            <RadarIcon data-icon="inline-start" />
                                                            {t("geofence", { radius: poi.geofenceRadius })}
                                                        </Badge>
                                                        {poi.audioStatus === "completed" && (
                                                            <Badge variant="secondary">
                                                                <HeadphonesIcon data-icon="inline-start" />
                                                                {t("audioReady")}
                                                            </Badge>
                                                        )}
                                                    </div>
                                                </CardContent>

                                                <CardFooter className="justify-end">
                                                    <Button
                                                        variant={isSelected ? "default" : "ghost"}
                                                        size="xs"
                                                        onClick={event => {
                                                            event.stopPropagation();
                                                            handleSelectPoi(poi);
                                                        }}
                                                    >
                                                        <NavigationIcon data-icon="inline-start" />
                                                        {t("focusOnMap")}
                                                    </Button>
                                                </CardFooter>
                                            </Card>
                                        );
                                    })
                                )}
                            </div>
                        )}
                    </ScrollArea>
                </SidebarContent>

                <SidebarRail />
            </Sidebar>

            <SidebarInset className="relative h-dvh flex-1 overflow-hidden">
                <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
                    <SidebarTrigger
                        variant="outline"
                        size="icon"
                        className="pointer-events-auto bg-background/95 shadow-sm backdrop-blur-xs hover:bg-background"
                    />
                    <Button
                        variant="outline"
                        size="sm"
                        className="pointer-events-auto bg-background/95 shadow-sm backdrop-blur-xs hover:bg-background"
                        disabled={locationStatus === "locating"}
                        onClick={handleRequestLocation}
                    >
                        {locationStatus === "locating" ? (
                            <Spinner data-icon="inline-start" />
                        ) : (
                            <LocateFixedIcon data-icon="inline-start" />
                        )}
                        {t("locateMe")}
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger
                            render={
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="pointer-events-auto bg-background/95 shadow-sm backdrop-blur-xs hover:bg-background"
                                    disabled={isPendingLocale}
                                    aria-label={t("changeLanguage")}
                                />
                            }
                        >
                            {isPendingLocale ? (
                                <Spinner data-icon="inline-start" />
                            ) : (
                                <LanguagesIcon data-icon="inline-start" />
                            )}
                            <span>{currentLocaleMeta.name}</span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="min-w-36">
                            <DropdownMenuGroup>
                                <DropdownMenuLabel>{t("language")}</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {SUPPORTED_LOCALES.map(item => (
                                    <DropdownMenuItem
                                        key={item.code}
                                        onClick={() => handleLanguageChange(item.code)}
                                        className="flex items-center justify-between gap-2"
                                    >
                                        <span>{item.name}</span>
                                        {locale === item.code && <CheckIcon />}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {!menuId && (
                        <Button
                            variant="secondary"
                            size="sm"
                            className="pointer-events-auto shadow-sm"
                            onClick={() => centerMapAt(displayCursorCoords, DEFAULT_ZOOM)}
                        >
                            <CrosshairIcon data-icon="inline-start" />
                            <span className="font-mono text-xs">{formatCoordinates(displayCursorCoords)}</span>
                        </Button>
                    )}

                    {focusedMenu && (
                        <div className="pointer-events-auto flex items-center gap-1.5 rounded-lg border bg-background/95 p-1 shadow-sm backdrop-blur-xs">
                            <Badge variant="secondary" className="gap-1 font-medium">
                                <UtensilsIcon data-icon="inline-start" />
                                <span className="max-w-36 truncate">{focusedMenu.name}</span>
                            </Badge>
                            <Button
                                variant={isRoomJoined ? "secondary" : "default"}
                                size="xs"
                                onClick={handleToggleRoomJoined}
                            >
                                <RadioIcon
                                    data-icon="inline-start"
                                    className={isRoomJoined ? "animate-pulse text-green-500" : ""}
                                />
                                <span>{isRoomJoined ? t("joinedRoom") : t("joinRoom")}</span>
                                {typeof roomCount === "number" && (
                                    <span className="ml-1 text-[10px] opacity-80">({roomCount})</span>
                                )}
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon-xs"
                                onClick={handleClearMenu}
                                aria-label={t("backToExplore")}
                            >
                                <XIcon />
                            </Button>
                        </div>
                    )}
                </div>

                <Map
                    ref={mapRef}
                    workerUrl="/maplibre-gl-worker.mjs"
                    initialViewState={{
                        longitude: cursorCoords.lng,
                        latitude: cursorCoords.lat,
                        zoom: DEFAULT_ZOOM,
                    }}
                    mapStyle={MAP_STYLE_URL}
                    style={{ width: "100%", height: "100%" }}
                    onLoad={() => setIsMapLoaded(true)}
                    onClick={handleMapClick}
                >
                    <NavigationControl position="bottom-right" />
                    <ScaleControl position="bottom-left" />

                    {/* Menu POIs Geofences Circles */}
                    {menuGeofencesGeoJson && (
                        <Source id="menu-geofences-source" type="geojson" data={menuGeofencesGeoJson}>
                            <Layer
                                id="menu-geofence-fill"
                                type="fill"
                                paint={{
                                    "fill-color": [
                                        "case",
                                        ["get", "isActive"],
                                        "#10b981",
                                        ["get", "isInside"],
                                        "#3b82f6",
                                        "#6366f1",
                                    ],
                                    "fill-opacity": ["case", ["get", "isActive"], 0.25, ["get", "isInside"], 0.2, 0.1],
                                }}
                            />
                            <Layer
                                id="menu-geofence-outline"
                                type="line"
                                paint={{
                                    "line-color": [
                                        "case",
                                        ["get", "isActive"],
                                        "#10b981",
                                        ["get", "isInside"],
                                        "#3b82f6",
                                        "#6366f1",
                                    ],
                                    "line-width": 2,
                                    "line-dasharray": [3, 2],
                                }}
                            />
                        </Source>
                    )}

                    {!menuId && (
                        <Source id="search-radius-source" type="geojson" data={circleGeoJson}>
                            <Layer
                                id="search-radius-fill"
                                type="fill"
                                paint={{
                                    "fill-color": "#3b82f6",
                                    "fill-opacity": 0.08,
                                }}
                            />
                            <Layer
                                id="search-radius-outline"
                                type="line"
                                paint={{
                                    "line-color": "#2563eb",
                                    "line-width": 1.5,
                                    "line-dasharray": [2, 2],
                                    "line-opacity": 0.5,
                                }}
                            />
                        </Source>
                    )}

                    {userCoords && isCustomCursor && (
                        <Marker longitude={userCoords.lng} latitude={userCoords.lat} anchor="center">
                            <Tooltip>
                                <TooltipTrigger
                                    render={
                                        <button
                                            type="button"
                                            aria-label={t("yourLocation")}
                                            onClick={event => {
                                                event.stopPropagation();
                                                handleRequestLocation();
                                            }}
                                            className="relative flex size-5 cursor-pointer items-center justify-center outline-none"
                                        />
                                    }
                                >
                                    <span className="absolute size-5 animate-ping rounded-full bg-primary/35" />
                                    <span className="relative size-3 rounded-full border-2 border-background bg-primary shadow-sm" />
                                </TooltipTrigger>
                                <TooltipContent side="top">{t("yourLocation")}</TooltipContent>
                            </Tooltip>
                        </Marker>
                    )}

                    {!menuId && (
                        <Marker
                            longitude={displayCursorCoords.lng}
                            latitude={displayCursorCoords.lat}
                            anchor="center"
                            draggable
                            onDragStart={handleCursorDragStart}
                            onDrag={handleCursorDrag}
                            onDragEnd={handleCursorDragEnd}
                        >
                            <Tooltip>
                                <TooltipTrigger
                                    render={
                                        <div
                                            role="button"
                                            tabIndex={0}
                                            aria-label={t("searchCursor")}
                                            onClick={event => {
                                                event.stopPropagation();
                                                centerMapAt(displayCursorCoords, DEFAULT_ZOOM);
                                            }}
                                            className="relative flex size-10 cursor-grab items-center justify-center outline-none active:cursor-grabbing"
                                        />
                                    }
                                >
                                    <span className="absolute size-9 animate-ping rounded-full bg-primary/25" />
                                    <span className="relative flex size-8 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md">
                                        <CrosshairIcon className="size-4" />
                                    </span>
                                </TooltipTrigger>
                                <TooltipContent side="top">
                                    {t("searchCursor")} ({formatCoordinates(displayCursorCoords)})
                                </TooltipContent>
                            </Tooltip>
                        </Marker>
                    )}

                    {/* Menu POIs Markers (when viewing a menu) */}
                    {menuId &&
                        menuPois.map(poi => {
                            if (!poi.location) {
                                return null;
                            }
                            const isSelected = poi.id === selectedPoiId;
                            const isPlayingThis = activeTrack?.poiId === poi.id && isPlaying;
                            return (
                                <Marker
                                    key={`menu-poi-${poi.id}`}
                                    longitude={poi.location.x}
                                    latitude={poi.location.y}
                                    anchor="bottom"
                                >
                                    <Tooltip>
                                        <TooltipTrigger
                                            render={
                                                <Button
                                                    variant={isSelected || isPlayingThis ? "default" : "secondary"}
                                                    size={isSelected ? "sm" : "icon-sm"}
                                                    onClick={event => {
                                                        event.stopPropagation();
                                                        handleSelectPoi(poi);
                                                    }}
                                                    className={cn(
                                                        "rounded-full shadow-lg ring-2 ring-primary ring-offset-2 ring-offset-background",
                                                        isPlayingThis && "ring-4 ring-primary animate-pulse",
                                                    )}
                                                />
                                            }
                                        >
                                            {isPlayingThis ? (
                                                <HeadphonesIcon data-icon={isSelected ? "inline-start" : undefined} />
                                            ) : (
                                                <UtensilsIcon data-icon={isSelected ? "inline-start" : undefined} />
                                            )}
                                            {isSelected && <span className="max-w-36 truncate">{poi.name}</span>}
                                        </TooltipTrigger>
                                        <TooltipContent side="top">
                                            {poi.name} ({focusedMenu?.name})
                                            {typeof poi.audioPriority === "number"
                                                ? ` • ${t("audioPriority", { priority: poi.audioPriority })}`
                                                : ""}
                                        </TooltipContent>
                                    </Tooltip>
                                </Marker>
                            );
                        })}

                    {/* Nearby POIs Markers (when not viewing a specific menu) */}
                    {!menuId &&
                        filteredPois.map(({ poi, distanceMeters }) => {
                            const { x, y } = poi.location;
                            const isSelected = poi.id === selectedPoiId;

                            return (
                                <Marker key={poi.id} longitude={x} latitude={y} anchor="bottom">
                                    <Tooltip>
                                        <TooltipTrigger
                                            render={
                                                <Button
                                                    variant={isSelected ? "default" : "secondary"}
                                                    size={isSelected ? "sm" : "icon-sm"}
                                                    onClick={event => {
                                                        event.stopPropagation();
                                                        handleSelectPoi(poi);
                                                    }}
                                                    className="rounded-full shadow-md ring-2 ring-background"
                                                />
                                            }
                                        >
                                            <MapPinIcon data-icon={isSelected ? "inline-start" : undefined} />
                                            {isSelected && <span className="max-w-32 truncate">{poi.name}</span>}
                                        </TooltipTrigger>
                                        <TooltipContent side="top">
                                            {poi.name} ({formatDistance(distanceMeters)})
                                        </TooltipContent>
                                    </Tooltip>
                                </Marker>
                            );
                        })}

                    {selectedPoiEntry && (
                        <Popup
                            longitude={selectedPoiEntry.poi.location.x}
                            latitude={selectedPoiEntry.poi.location.y}
                            anchor="bottom"
                            offset={28}
                            closeButton={false}
                            closeOnClick={false}
                            maxWidth="320px"
                        >
                            <Card size="sm" className="w-72 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="truncate">{selectedPoiEntry.poi.name}</CardTitle>
                                    <CardAction>
                                        <Button
                                            variant="ghost"
                                            size="icon-xs"
                                            onClick={() => setSelectedPoiId(null)}
                                            aria-label="Close"
                                        >
                                            <XIcon />
                                        </Button>
                                    </CardAction>
                                    {selectedPoiEntry.poi.description && (
                                        <CardDescription className="line-clamp-3">
                                            {selectedPoiEntry.poi.description}
                                        </CardDescription>
                                    )}
                                </CardHeader>

                                <CardContent className="flex flex-col gap-2">
                                    {selectedPoiEntry.poi.menu && (
                                        <>
                                            <Separator />
                                            <div
                                                role="button"
                                                tabIndex={0}
                                                onClick={() => {
                                                    if (selectedPoiEntry.poi.menu?.id) {
                                                        handleSelectMenu(selectedPoiEntry.poi.menu.id);
                                                    }
                                                }}
                                                className="flex cursor-pointer flex-col gap-1 rounded-lg border border-transparent bg-muted/60 p-2 transition-colors hover:border-border hover:bg-muted"
                                            >
                                                <div className="flex items-center justify-between gap-1.5 text-xs font-medium">
                                                    <div className="flex min-w-0 items-center gap-1.5 truncate">
                                                        <UtensilsIcon className="size-3.5 shrink-0 text-muted-foreground" />
                                                        <span className="truncate">
                                                            {selectedPoiEntry.poi.menu.name}
                                                        </span>
                                                    </div>
                                                    <Badge variant="outline" className="text-[10px]">
                                                        {t("menuLabel")}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <MapPinIcon className="size-3.5 shrink-0" />
                                                    <span className="truncate">
                                                        {selectedPoiEntry.poi.menu.address}
                                                    </span>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <Badge variant="secondary">
                                            {formatDistance(selectedPoiEntry.distanceMeters)}
                                        </Badge>
                                        <Badge variant="outline">
                                            <EyeIcon data-icon="inline-start" />
                                            {t("visits", { count: selectedPoiEntry.poi.visitCount })}
                                        </Badge>
                                        <Badge variant="outline">
                                            <RadarIcon data-icon="inline-start" />
                                            {t("geofence", { radius: selectedPoiEntry.poi.geofenceRadius })}
                                        </Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </Popup>
                    )}
                </Map>

                {/* Hidden Audio Element */}
                <audio
                    ref={audioRef}
                    preload="metadata"
                    onTimeUpdate={() => {
                        if (audioRef.current) {
                            setCurrentTime(audioRef.current.currentTime);
                        }
                    }}
                    onLoadedMetadata={() => {
                        if (audioRef.current) {
                            setDuration(audioRef.current.duration || 0);
                        }
                    }}
                    onEnded={() => {
                        setIsPlaying(false);
                        setCurrentTime(0);
                    }}
                    onError={() => {
                        setIsPlaying(false);
                    }}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                />

                {/* Now Playing Bar */}
                <NowPlayingBar
                    track={activeTrack}
                    isPlaying={isPlaying}
                    currentTime={currentTime}
                    duration={duration}
                    isMuted={isMuted}
                    onTogglePlay={handleTogglePlay}
                    onSeek={handleSeek}
                    onSkip={handleSkip}
                    onToggleMute={handleToggleMute}
                    onClose={handleClosePlayer}
                />
            </SidebarInset>
        </SidebarProvider>
    );
}
