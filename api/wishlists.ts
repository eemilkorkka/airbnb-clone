import "server-only";

import { API_URL } from "@/constants/general";
import { CreateWishlistDto, SaveToWishlistResponse, Wishlist } from "@/types/Wishlist";

export async function getOwnWishlists(accessToken: string): Promise<Wishlist[] | undefined> {
    if (!accessToken) return; 
    
    const response = await fetch(`${API_URL}/wishlists/me`, {
        headers: {
            "Authorization": `Bearer ${accessToken}`
        },
        next: { tags: ["wishlists"] }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to fetch wishlists");
    }

    return result;
}

export async function getWishlistById(id: string, accessToken: string): Promise<Wishlist> {
    const response = await fetch(`${API_URL}/wishlists/${id}`, {
        headers: {
            "Authorization": `Bearer ${accessToken}`
        },
        next: { tags: [`wishlist-${id}`] }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to fetch wishlist");
    }

    return result;
}

export async function createWishlist(wishList: CreateWishlistDto, accessToken: string): Promise<Wishlist> {
    const response = await fetch(`${API_URL}/wishlists`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`
        },
        body: JSON.stringify(wishList),
    });
    
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to create wishlist");
    }

    return result;
}

export async function saveListingToWishlist(listingId: string, wishlistId: string, accessToken: string): Promise<SaveToWishlistResponse> {
    const response = await fetch(`${API_URL}/wishlists/${wishlistId}/listing/${listingId}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.title || "Failed to save listing to wishlist");
    }

    return result;
}

export async function unsaveListingFromWishlist(listingId: string, accessToken: string): Promise<void> {
    const response = await fetch(`${API_URL}/wishlists/listing/${listingId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        const result = await response.json();
        throw new Error(result.title || "Failed to unsave listing from wishlist");
    }
}