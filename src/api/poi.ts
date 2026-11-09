import request from "@/api/request";

export type AudioStatus = "processing" | "completed" | "waiting" | "failed";

export type SupportedLanguage = "vi" | "en" | "ja" | "ko" | "zh-CN";

export interface MenuSummaryResponseDto {
    id: string;
    name: string;
    address: string;
    visitCount: number;
}

export interface PoiLocationDto {
    x: number;
    y: number;
}

export interface PoiResponseDto {
    id: string;
    ownerId?: string;
    name: string;
    description?: string;
    menuId?: string | null;
    menu?: MenuSummaryResponseDto | null;
    images: string[];
    visitCount: number;
    location: PoiLocationDto;
    geofenceRadius: number;
    audioPriority: number;
    audioStatus?: AudioStatus;
    activationRequest?: boolean;
    isActive?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface PoiLocalizationResponseDto {
    language: SupportedLanguage;
    description: string;
    audioPath?: string | null;
    listenCount: number;
    visitCount: number;
}

export interface PoiDetailResponseDto extends PoiResponseDto {
    localizations: PoiLocalizationResponseDto[];
}

export interface CountResponseDto {
    count: number;
}

export interface GetNearbyPoisParams {
    lat: number;
    lng: number;
    radius: number;
    limit?: number;
    offset?: number;
}

export const getNearbyPois = async (params: GetNearbyPoisParams): Promise<PoiResponseDto[]> => {
    const { data } = await request.get<PoiResponseDto[]>("/poi/nearby", {
        params,
    });
    return data;
};

export const getPoiById = async (id: string): Promise<PoiDetailResponseDto> => {
    const { data } = await request.get<PoiDetailResponseDto>(`/poi/${id}`);
    return data;
};

export const recordPoiVisit = async (id: string): Promise<CountResponseDto> => {
    const { data } = await request.post<CountResponseDto>(`/poi/${id}/visit`);
    return data;
};

export const recordPoiListen = async (id: string, language: SupportedLanguage): Promise<CountResponseDto> => {
    const { data } = await request.post<CountResponseDto>(`/poi/${id}/listen`, null, {
        params: { language },
    });
    return data;
};

export const getPoiBannerImage = (id: string) => {
    return `${process.env.NEXT_PUBLIC_STATIC_URL}/poi/${id}`;
};

export const getPoiAudioUrl = (id: string, language: SupportedLanguage, audioPath?: unknown): string => {
    const staticBase = process.env.NEXT_PUBLIC_STATIC_URL?.replace(/\/$/, "") ?? "";
    let rawPath: string | null = null;
    if (typeof audioPath === "string") {
        rawPath = audioPath;
    } else if (audioPath && typeof audioPath === "object") {
        if ("path" in audioPath && typeof (audioPath as { path?: unknown }).path === "string") {
            rawPath = (audioPath as { path: string }).path;
        } else if ("url" in audioPath && typeof (audioPath as { url?: unknown }).url === "string") {
            rawPath = (audioPath as { url: string }).url;
        }
    }

    if (rawPath) {
        if (rawPath.startsWith("http://") || rawPath.startsWith("https://")) {
            return rawPath;
        }
        const cleaned = rawPath.startsWith("/") ? rawPath.slice(1) : rawPath;
        return `${staticBase}/${cleaned}`;
    }
    return `${staticBase}/poi/${id}/${language}.mp3`;
};
