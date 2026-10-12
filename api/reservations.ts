import { API_URL } from "@/constants/general";
import { cacheLife, cacheTag } from "next/cache";
import { Reservation } from "@/types/Reservation";

export async function reserveListing(listingId: string, formData: FormData, bearerToken: string): Promise<Reservation> {
    const checkIn = formData.get("check-in") as string;
    const checkOut = formData.get("check-out") as string;
    const adults = parseInt(formData.get("adults") as string) || 1;
    const children = parseInt(formData.get("children") as string) || 0;
    const infants = parseInt(formData.get("infants") as string) || 0;

    const response = await fetch(`${API_URL}/reservations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${bearerToken}`
        },
        body: JSON.stringify({
            listingId,
            checkIn: checkIn,
            checkOut: checkOut,
            adults,
            children,
            infants,
            guests: adults + children + infants
        }),
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to create reservation");
    }

    return result;
}

export async function getBookedDatesByListingId(listingId: string): Promise<{ checkIn: Date; checkOut: Date }[]> {
    "use cache";
    cacheLife("hours");
    cacheTag(`listing-${listingId}-booked-dates`);

    const response = await fetch(`${API_URL}/reservations/listing/${listingId}`);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to fetch booked dates");
    }

    return result;
}