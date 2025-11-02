import { tmdbApiClient } from "@/apiClient/tmdbApi";
import { TMDB_ENDPOINTS } from "@/constant/api/tmbd";
import { DEFAULT_GENRES_LANGUAGE } from "@/constant/global";
import { NextResponse } from "next/server";

/**
 * GET genres from TMDB API
 * @param {Request} req - The incoming request object
 * @returns {NextResponse} JSON response containing genres or error message
*/
export async function GET(req: Request) {
    try {
        const { data } = await tmdbApiClient.get(TMDB_ENDPOINTS.GENRES, { params: { language: DEFAULT_GENRES_LANGUAGE } });
        return NextResponse.json(data.genres);
    } catch (err: any) {
        return NextResponse.json({ error: err?.message ?? "Unknown error" }, { status: 500 });
    }
}
