"use server";

import { editListing } from "@/api/listings";
import { getSession } from "@/lib/session";
import { getClaims } from "@/lib/claims";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function chooseStructure(
	listingId: string,
	initialState: ListingMutationResponse,
	data: FormData,
): Promise<ListingMutationResponse> {
	const structure = data.get("structure") as string;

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
				path: "/structure",
				value: structure,
			},
		],
		session.access_token,
	);

	const result = await response.json();

	if (!response.ok) {
		const error =
			result.errors?.Listing?.[0] ??
			result.errors?.["Structure"]?.[0] ??
			"An error occurred.";

		return {
			success: false,
			error: error || "An error occurred.",
		};
	}

	revalidateTag(`listing-${listingId}`, "max");
	revalidatePath(`/become-a-host/${listingId}/structure`);
	revalidateTag("own-listings", "max");

	return {
		success: true,
		redirectUrl: `/become-a-host/${listingId}/privacy-type`,
	};
}
