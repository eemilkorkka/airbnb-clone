import { getOwnListings } from "@/api/listings";
import { requireUser } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingDialog } from "@/components/Listing/ListingDialog";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function ListingsPage() {
	await requireUser();
	const session = await getSession();

	const listings = await getOwnListings(session?.access_token ?? "");

	return (
		<div className="page-container">
			<div className="space-y-8">
				<h1 className="text-3xl font-semibold">Your listings</h1>
				<div className="flex flex-wrap gap-4">
					{listings.map((listing) => (
						<ListingDialog key={listing.id} listing={listing} />
					))}
				</div>
			</div>
		</div>
	);
}
