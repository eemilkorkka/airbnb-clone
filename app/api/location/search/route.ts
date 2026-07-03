import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const street = searchParams.get("street");
    const city = searchParams.get("city");
    const country = searchParams.get("country");

    if (!street || !city || !country) {
        return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
    }

    try {
        const response = await fetch(`https://geocode.maps.co/search?api_key=${process.env.GEOCODE_API_KEY}&street=${street}&city=${city}&country=${country}`);
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Failed to fetch location data.";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}