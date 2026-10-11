import { getListings } from "@/api/listings";
import { Suspense } from "react";
import { Metadata } from "next";
import { ListingsContainer } from "@/components/Listing/ListingsContainer";
import { addDays } from "date-fns";
import {
	ListingsRow,
	ListingsRowSkeleton,
} from "@/components/Listing/ListingsRow/ListingsRow";

export const metadata: Metadata = {
	description:
		"Welcome to Airbnb Clone, your go-to platform for booking unique accommodations around the world.",
};

export default function Home() {
	return (
		<div className="page-container sm:mt-45">
			<Suspense fallback={<ListingsRowSkeleton />}>
				<ListingsContainer>
					<div className="space-y-6">
						<div className="space-y-4">
							<Suspense fallback={<ListingsRowSkeleton />}>
								<AvailableListingsForSimilarDates />
							</Suspense>
						</div>
					</div>
				</ListingsContainer>
			</Suspense>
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
