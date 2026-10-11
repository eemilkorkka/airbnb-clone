import { getListings } from "@/api/listings";
import { Suspense } from "react";
import { Metadata } from "next";
import { ListingsContainer } from "@/components/Listing/ListingsContainer";
import { addDays } from "date-fns";
import {
	ListingsRow,
	ListingsRowSkeleton,
} from "@/components/Listing/ListingsRow/ListingsRow";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	description:
		"Welcome to Airbnb Clone, your go-to platform for booking unique accommodations around the world.",
};

export default function Home() {
	return (
		<div className="page-container sm:mt-45">
			<ListingsContainer>
				<div className="space-y-6">
					<div className="space-y-4">
						<Suspense fallback={<ListingsRowSkeleton />}>
							<AvailableListingsForSimilarDates />
						</Suspense>
					</div>
				</div>
			</ListingsContainer>
		</div>
	);
}

async function AvailableListingsForSimilarDates() {
	const listings = await getListings(
		`checkIn=${new Date().toISOString().split("T")[0]}
		&checkOut=${addDays(new Date(), 3).toISOString().split("T")[0]}
		&limit=7`,
	);

	return (
		<ListingsRow title="Available for similar dates" listings={listings} />
	);
}
