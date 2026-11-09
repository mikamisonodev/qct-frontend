import request from "@/api/request";

export type MenuTranslationStatus = "processing" | "completed" | "waiting" | "failed";

export interface MenuLocalizationResponseDto {
    language: "vi" | "en" | "ja" | "ko" | "zh-CN";
    description: string;
}

export interface PoiSummaryResponseDto {
    id: string;
    name: string;
    visitCount: number;
    listenCount?: number;
}

export interface MenuDetailResponseDto {
    id: string;
    ownerId?: string;
    name: string;
    address: string;
    description?: string;
    image?: string | null;
    visitCount: number;
    translateStatus?: MenuTranslationStatus;
    createdAt?: string;
    updatedAt?: string;
    localizations: MenuLocalizationResponseDto[];
    pois: PoiSummaryResponseDto[];
}

export interface RoomEventResponseDto {
    joinedCount: number;
}

export const getMenuById = async (id: string): Promise<MenuDetailResponseDto> => {
    const { data } = await request.get<MenuDetailResponseDto>(`/menu/${id}`);
    return data;
};

export const getMenuRoomJoinedCount = async (id: string): Promise<RoomEventResponseDto> => {
    const { data } = await request.get<RoomEventResponseDto>(`/menu/${id}/room/joined`);
    return data;
};

export const getMenuBannerImage = (id: string): string => {
    if (id.startsWith("http://") || id.startsWith("https://")) {
        return id;
    }
    const baseUrl = process.env.NEXT_PUBLIC_STATIC_URL?.replace(/\/$/, "") ?? "";
    return `${baseUrl}/menu/${id}`;
};
