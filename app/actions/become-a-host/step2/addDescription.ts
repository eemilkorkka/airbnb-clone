"use server";

import { editListing } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidatePath, revalidateTag } from "next/cache";

export default async function addDescription(
	listingId: string,
	initialState: ListingMutationResponse,
	data: FormData,
): Promise<ListingMutationResponse> {
	const description = data.get("description") as string;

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
				path: "/description",
				value: description.trim(),
			},
		],
		session.access_token,
	);

	const result = await response.json();

	if (!response.ok) {
		return {
			success: false,
			error: result.errors?.["Description"]?.[0] || "An error occurred.",
		};
	}

	revalidateTag(`listing-${listingId}`, "max");
	revalidatePath(`/become-a-host/${listingId}/description`);
	revalidateTag("own-listings", "max");

	return {
		success: true,
		redirectUrl: `/become-a-host/${listingId}/finish-setup`,
	};
}
