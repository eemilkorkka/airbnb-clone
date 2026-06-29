import { API_URL } from "@/constants/general";
import { BookingConfirmationDTO, Listing } from "@/types/Listing";
import { PatchDocument } from "@/types/PatchDocument";
import { Photo } from "@/types/Photo";

export async function getListings(): Promise<Listing[]> {
    const response = await fetch(`${API_URL}/listings`, {
        next: { tags: ["listings"] }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to fetch listings");
    }

    return result;
}

export async function getListingById(listingId: string): Promise<Listing | null> {
    const response = await fetch(`${API_URL}/listings/${listingId}`, {
        next: { tags: [`listing-${listingId}`] },
    });

    if (response.status === 404 || response.status === 400) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Failed to fetch listing");
    }

    return response.json();
}

export function editListing(listingId: string, patchDocument: PatchDocument[], bearerToken: string): Promise<Response> {
    const response = fetch(`${API_URL}/listings/${listingId}/edit`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json-patch+json",
            "Authorization": `Bearer ${bearerToken}`
        },
        body: JSON.stringify(patchDocument)
    });

    return response;
}

export async function getPhotosByListingId(listingId: string): Promise<Photo[]> {
    const response = await fetch(`${API_URL}/listings/${listingId}/photos`, {
        next: { tags: [`listing-${listingId}-photos`] },
    });

    return response.json();
}

export async function getBookingConfirmationByListingId(listingId: string): Promise<BookingConfirmationDTO | null> {
    const response = await fetch(`${API_URL}/listings/${listingId}/book/confirmation`, {
        next: { tags: [`listing-${listingId}-booking-confirmation`] },
    });

    const result = await response.json();

    if (response.status === 404 || response.status === 400) {
        return null;
    }

    if (!response.ok) {
        throw new Error(result.title || "Failed to fetch booking confirmation details");
    }
    
    return result;
}