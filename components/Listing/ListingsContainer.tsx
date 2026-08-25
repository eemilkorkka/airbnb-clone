import { getOwnWishlists } from "@/api/wishlists";
import { SavedListingsProvider } from "@/context/SavedListingsContext";
import { savedListingIdsSet } from "@/lib/listing";
import { getSession } from "@/lib/session";

export const ListingsContainer = async ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const session = await getSession();
	const [wishlists, savedListingIds] = await Promise.all([
		getOwnWishlists(session?.access_token ?? ""),
		savedListingIdsSet(session?.access_token ?? ""),
	]);

	return (
		<SavedListingsProvider
			wishlists={wishlists}
			savedListingIds={savedListingIds}
		>
			{children}
		</SavedListingsProvider>
	);
};
