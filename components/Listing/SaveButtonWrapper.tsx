import { getSession } from "@/lib/session";
import { SaveButton } from "./SaveButton";
import { getOwnWishlists } from "@/api/wishlists";
import { cache } from "react";

interface SaveButtonWrapperProps {
	listingId: string;
	location?: string;
	iconOnly?: boolean;
	iconClassName?: string;
}

const savedListingIdsSet = cache(async (accessToken: string) => {
	const wishlists = await getOwnWishlists(accessToken);
	const set = new Set<string>();
	wishlists?.forEach((w) => w.listings.map((l) => set.add(l.id)));
	return set;
});

export const SaveButtonWrapper = async ({
	listingId,
	location,
	iconOnly,
	iconClassName,
}: SaveButtonWrapperProps) => {
	const session = await getSession();

	const [wishlists, savedListingIds] = await Promise.all([
		getOwnWishlists(session?.access_token ?? ""),
		savedListingIdsSet(session?.access_token ?? ""),
	]);

	return (
		<SaveButton
			listingId={listingId}
			savedListingIds={savedListingIds}
			wishlists={wishlists}
			location={location}
			iconOnly={iconOnly}
			iconClassName={iconClassName}
		/>
	);
};
