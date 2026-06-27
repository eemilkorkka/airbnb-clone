"use server";

import { reserveListing } from "@/api/reservations";
import { getSession } from "@/lib/session";

export async function createReservation(formData: FormData) {
    const listingId = formData.get("listingId") as string;
    const checkIn = formData.get("check-in") as string;
    const checkOut = formData.get("check-out") as string;

    const adults = parseInt(formData.get("adults") as string) || 1;
    const children = parseInt(formData.get("children") as string) || 0;
    const infants = parseInt(formData.get("infants") as string) || 0;
    const guests = adults + children + infants;

    if (!listingId || !checkIn || !checkOut || !adults) {
        return { success: false, error: "Missing required fields." };
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
        return { success: false, error: "Check-out date must be after check-in date." };
    }

    const session = await getSession();

    if (!session) {
        return { success: false, error: "Unauthorized." };
    }

    try {
        const reservation = await reserveListing({
            listingId: listingId,
            checkIn: new Date(checkIn),
            checkOut: new Date(checkOut),
            guests: guests,
            adults: adults,
            children: children,
            infants: infants,
        }, session.access_token);

        return { success: true, reservation };
    } catch (error) {
        return { success: false, error: error instanceof Error ? error.message : "Failed to create reservation." };
    }
}