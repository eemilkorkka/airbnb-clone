"use server";

import { API_URL } from "@/constants/general";
import { getSession } from "@/lib/session";
import { getClaims } from "@/lib/claims";
import { Listing } from "@/types/Listing";
import { redirect } from "next/navigation";

export default async function createListing() {
    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        return redirect("/login");
    }

    const response = await fetch(`${API_URL}/listings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
        }
    });

    const listing: Listing = await response.json();

    const BASE_URL = `/become-a-host/${listing.id}`;

    const steps = [
        { condition: !listing.structure, path: "structure" },
        { condition: !listing.privacyType, path: "privacy-type" },
        { condition: !listing.location, path: "location" },
        { condition: !listing.beds || !listing.bathrooms || !listing.guests, path: "floor-plan" },
        { condition: listing.amenities.length === 0, path: "amenities" },
        { condition: listing.photos.length === 0, path: "photos" },
        { condition: !listing.title, path: "title" },
        { condition: !listing.description, path: "description" },
        { condition: !listing.priceWeekday || !listing.priceWeekend, path: "pricing" },
    ];

    const failedStep = steps.find(step => step.condition);
    return redirect(`${BASE_URL}/${failedStep ? failedStep.path : "finish-setup"}`);
}