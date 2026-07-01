import { Listing } from "./Listing";

export type Wishlist = {
    id: string;
    title: string;
    userId: string;
    listings: Listing[];    
}

export type CreateWishlistDto = {
    title: string;
    listingId: string;
}

export type SaveToWishlistResponse = {
    id: string;
    listing: Listing;
}