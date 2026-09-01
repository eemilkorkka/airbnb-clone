"use server";

import { deleteListingById } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteListing(listingId: string) {
	const [claimsData, session] = await Promise.all([
		getClaims(),
		getSession(),
	]);

	if (!claimsData?.claims || !session) {
		return { success: false, error: "Unauthorized." };
	}

	try {
		await deleteListingById(listingId, session.access_token);
		updateTag("listings");
		updateTag("own-listings");

		redirect("/hosting/listings");
		return { success: true };
	} catch (error) {
		return {
			success: false,
			error: error instanceof Error ? error.message : "Unknown error",
		};
	}
}
