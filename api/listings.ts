import { API_URL } from "@/constants/general";
import { Listing } from "@/types/Listing";

export async function getListingById(listingId: string): Promise<Listing> {
    const response = await fetch(`${API_URL}/listings/${listingId}`, {
        next: { tags: [`listing-${listingId}`] } 
    });

    return response.json();
}