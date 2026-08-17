"use server";

import { editListing } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingMutationResponse } from "@/types/Listing";
import { updateTag } from "next/cache";

export async function editGuestsCount(
	listingId: string,
	initialState: ListingMutationResponse,
	formData: FormData,
) {
	const guestsCount = Number(formData.get("guestsCount"));

	if (
		!guestsCount ||
		typeof guestsCount !== "number" ||
		guestsCount < 1 ||
		guestsCount > 16
	) {
		return { success: false, error: "Invalid guests count" };
	}

	const [claimsData, session] = await Promise.all([
		getClaims(),
		getSession(),
	]);

	if (!claimsData?.claims || !session) {
		return { success: false, error: "Unauthorized." };
	}

	const response = await editListing(
		listingId,
		[
			{
				op: "replace",
				path: "/guests",
				value: guestsCount,
			},
		],
		session.access_token,
	);

	const result = await response.json();

	if (!response.ok) {
		return {
			success: false,
			error:
				result.errors?.["Guests"]?.[0] ||
				"An error occurred while updating the guests count.",
		};
	}

	updateTag(`listing-${listingId}`);
	return { success: true };
}
