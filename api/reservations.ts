import { API_URL } from "@/constants/general";
import { CreateReservationDTO, Reservation } from "@/types/Reservation";

export async function reserveListing(reservation: CreateReservationDTO, bearerToken: string): Promise<Reservation> {
    const response = await fetch(`${API_URL}/reservations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${bearerToken}`
        },
        body: JSON.stringify(reservation)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to create reservation");
    }

    return result;
}

export async function getBookedDatesByListingId(listingId: string): Promise<{ checkIn: Date; checkOut: Date }[]> {
    const response = await fetch(`${API_URL}/reservations/listing/${listingId}`, {
        next: { tags: [`listing-${listingId}-booked-dates`] },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch booked dates");
    }

    return response.json();
}