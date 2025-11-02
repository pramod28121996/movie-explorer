
import { tmdbApiClient } from "@/apiClient/tmdbApi";
import { TMDB_ENDPOINTS } from "@/constant/api/tmbd";
import { NextResponse } from "next/server";

/**
 * GET movies from TMDB API
 * @param req 
 * @returns {NextResponse} JSON response containing movies or error message 
 */
export async function GET(req: Request) {
    try {
        const url = new URL(req.url);
        const page = Number(url.searchParams.get("page") || "1");

        const params: Record<string, any> = {};
        url.searchParams.forEach((value, key) => {
            if (key === "page") return;
            params[key] = value;
        });
        const { data } = await tmdbApiClient.get(TMDB_ENDPOINTS.DISCOVER_MOVIES, { params: { page, ...params } });
        return NextResponse.json(data);
    } catch (err: any) {
        return NextResponse.json({ error: err?.message ?? "Unknown error" }, { status: 500 });
    }
}
