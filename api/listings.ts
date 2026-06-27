import { API_URL } from "@/constants/general";
import { Listing, Photo } from "@/types/Listing";
import { PatchDocument } from "@/types/PatchDocument";

export async function getListings(): Promise<Listing[]> {
    const response = await fetch(`${API_URL}/listings`, {
        next: { tags: ["listings"] }
    });

    return response.json();
}

export async function getListingById(listingId: string): Promise<Listing> {
    const response = await fetch(`${API_URL}/listings/${listingId}`, {
        next: { tags: [`listing-${listingId}`] },
    });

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