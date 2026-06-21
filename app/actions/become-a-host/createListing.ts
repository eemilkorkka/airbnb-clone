"use server";

import { API_URL } from "@/constants/general";
import { getSession } from "@/lib/session";
import { Listing } from "@/types/Listing";
import { redirect } from "next/navigation";

export default async function createListing() {
    const session = await getSession();

    const response = await fetch(`${API_URL}/listings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
        }
    });

    const listing: Listing = await response.json();

    const BASE_URL = `/become-a-host/${listing.id}`;

    if (response.ok) {
        if (!listing.structure && !listing.privacyType) {
            return redirect(`${BASE_URL}/structure`);
        } else if (listing.structure && !listing.privacyType) {
            return redirect(`${BASE_URL}/privacy-type`);
        } else if (listing.structure && listing.privacyType && !listing.location) {
            return redirect(`${BASE_URL}/location`);
        } else if (listing.structure && listing.privacyType && listing.location && (!listing.beds || !listing.bathrooms || !listing.guests)) {
            return redirect(`${BASE_URL}/floor-plan`);
        } else if (listing.structure && listing.privacyType && listing.location && listing.beds && listing.bathrooms && listing.guests && listing.amenities.length === 0) {
            return redirect(`${BASE_URL}/amenities`);
        } else if (listing.structure && listing.privacyType && listing.location && listing.beds && listing.bathrooms && listing.guests && listing.amenities.length > 0 && listing.photos.length === 0) {
            return redirect(`${BASE_URL}/photos`);
        } else if (listing.structure && listing.privacyType && listing.location && listing.beds && listing.bathrooms && listing.guests && listing.amenities.length > 0 && listing.photos.length > 0 && !listing.title) {
            return redirect(`${BASE_URL}/title`);
        } else if (listing.structure && listing.privacyType && listing.location && listing.beds && listing.bathrooms && listing.guests && listing.amenities.length > 0 && listing.photos.length > 0 && listing.title && !listing.description) {
            return redirect(`${BASE_URL}/description`);
        } else {
            return redirect(`${BASE_URL}/finish-setup`);
        }
    }
}