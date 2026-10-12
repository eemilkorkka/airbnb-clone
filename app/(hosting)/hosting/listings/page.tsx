import { getOwnListings } from "@/api/listings";
import { requireUser } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingDialog } from "@/components/Listing/ListingDialog";
import { Suspense } from "react";

export default function ListingsPage() {
	return (
		<div className="page-container">
			<div className="space-y-8">
				<h1 className="text-3xl font-semibold">Your listings</h1>
				<Suspense fallback={null}>
					<AuthenticatedListings />
				</Suspense>
			</div>
		</div>
	);
}

async function AuthenticatedListings() {
	await requireUser();
	const session = await getSession();

	const listings = await getOwnListings(session?.access_token ?? "");

	return (
		<div className="flex flex-wrap gap-4">
			{listings.map((listing) => (
				<ListingDialog key={listing.id} listing={listing} />
			))}
		</div>
	);
}
