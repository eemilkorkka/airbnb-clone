"use server";

import { editListing } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingMutationResponse } from "@/types/Listing";
import { updateTag } from "next/cache";

export default async function removeAmenity(
	listingId: string,
	initialState: ListingMutationResponse,
	index: number,
): Promise<ListingMutationResponse> {
	const [claimsData, session] = await Promise.all([
		getClaims(),
		getSession(),
	]);

	if (!claimsData?.claims || !session) {
		return { success: false, error: "Unauthorized." };
	}

	if (!listingId) {
		return { success: false, error: "Listing ID is required" };
	}

	const response = await editListing(
		listingId,
		[
			{
				op: "remove",
				path: `/amenities/${index}`,
			},
		],
		session.access_token,
	);

	const result = await response.json();

	if (!response.ok) {
		return { success: false, error: result.title || "An error occurred." };
	}

	updateTag(`listing-${listingId}`);

	return { success: true };
}
