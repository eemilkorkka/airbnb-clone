import { getOwnWishlists } from "@/api/wishlists";
import { Listing } from "@/types/Listing";
import { isWeekend } from "date-fns";
import { cache } from "react";

export const getListingPrice = (
	checkInDate: Date,
	numberOfNights: number,
	priceWeekday: number,
	priceWeekend: number,
): number => {
	let totalPrice = 0;
	const currentDate = new Date(checkInDate);

	for (let i = 0; i < numberOfNights; i++) {
		currentDate.setDate(checkInDate.getDate() + i);

		if (isWeekend(currentDate)) {
			totalPrice += priceWeekend;
		} else {
			totalPrice += priceWeekday;
		}
	}

	return totalPrice;
};

export const getNumberOfNights = (
	checkInDate: Date | null,
	checkOutDate: Date | null,
): number => {
	if (!checkInDate || !checkOutDate) return 0;
	return Math.ceil(
		(checkOutDate.getTime() - checkInDate.getTime()) /
			(1000 * 60 * 60 * 24),
	);
};

export const getListingCreationStep = (listing: Listing) => {
	if (!listing.guests || !listing.beds || !listing.bathrooms)
		return "floor-plan";

	if (!listing.location || Object.keys(listing.location).length === 0)
		return "location";

	if (!listing.privacyType) return "privacy-type";

	if (!listing.structure) return "floor-plan";

	if (!listing.amenities || !listing.amenities.length) return "amenities";

	if (!listing.description) return "description";

	if (!listing.photos || !listing.photos.length) return "photo-tour";

	if (!listing.title) return "title";

	if (!listing.priceWeekday || !listing.priceWeekend) return "pricing";
};

export const savedListingIdsSet = cache(async (accessToken: string) => {
	const wishlists = await getOwnWishlists(accessToken);
	const set = new Set<string>();
	wishlists?.forEach((w) => w.listings.map((l) => set.add(l.id)));
	return set;
});
