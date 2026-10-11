"use server";

import { editListing } from "@/api/listings";
import { getSession } from "@/lib/session";
import { getClaims } from "@/lib/claims";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";
import { PatchDocument } from "@/types/PatchDocument";

export default async function addFloorPlan(
	listingId: string,
	initialState: ListingMutationResponse,
	data: FormData,
): Promise<ListingMutationResponse> {
	const guests = data.get("guests") as string;
	const beds = data.get("beds") as string;
	const bathrooms = data.get("bathrooms") as string;

	const guestsNumber = Number(guests?.replace("+", "") ?? 0);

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

	const ops = [];

	if (guests)
		ops.push({
			op: "replace",
			path: "/guests",
			value: guestsNumber,
		} as PatchDocument);

	if (beds)
		ops.push({
			op: "replace",
			path: "/beds",
			value: beds,
		} as PatchDocument);

	if (bathrooms)
		ops.push({
			op: "replace",
			path: "/bathrooms",
			value: bathrooms,
		} as PatchDocument);

	const response = await editListing(listingId, ops, session?.access_token);

	const result = await response.json();

	if (!response.ok) {
		return {
			success: false,
			error: result.errors?.["Listing"]?.[0] || "An error occurred.",
		};
	}

	revalidateTag(`listing-${listingId}`, "max");
	revalidatePath(`/become-a-host/${listingId}/floor-plan`);
	revalidateTag("own-listings", "max");

	return {
		success: true,
		redirectUrl: `/become-a-host/${listingId}/stand-out`,
	};
}
