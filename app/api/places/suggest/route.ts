import { PlaceSuggestion } from "@/types/PlaceSuggestion";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") as string;
    const session_token = crypto.randomUUID();

    const response = await fetch(`https://api.mapbox.com/search/searchbox/v1/suggest?q=${encodeURIComponent(query)}&language=en&limit=5&session_token=${session_token}&access_token=${process.env.MAPBOX_ACCESS_TOKEN}`);

    if (!response.ok) {
        return NextResponse.json({ error: "Failed to fetch suggestions" }, { status: 500 });
    }

    const data = await response.json();
    return NextResponse.json(data.suggestions.filter((suggestion: PlaceSuggestion) => Object.keys(suggestion.context).length > 0));
}