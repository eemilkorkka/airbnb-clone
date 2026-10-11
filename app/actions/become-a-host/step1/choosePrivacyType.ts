"use server";

import { editListing } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function choosePrivacyType(
	listingId: string,
	initialState: ListingMutationResponse,
	data: FormData,
): Promise<ListingMutationResponse> {
	const privacyType = data.get("privacyType") as string;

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
				op: "replace",
				path: "/privacyType",
				value: privacyType,
			},
		],
		session.access_token,
	);

	const result = await response.json();

	if (!response.ok) {
		const error =
			result.errors?.Listing?.[0] ??
			result.errors?.["PrivacyType"]?.[0] ??
			"An error occurred.";

		return {
			success: false,
			error,
		};
	}

	revalidateTag(`listing-${listingId}`, "max");
	revalidatePath(`/become-a-host/${listingId}/privacy-type`);
	revalidateTag("own-listings", "max");

	return {
		success: true,
		redirectUrl: `/become-a-host/${listingId}/location`,
	};
}
