import { Listing } from "@/components/Listing/Listing";
import { getListings } from "@/api/listings";
import { CarouselItem } from "@/components/ui/carousel";
import { Metadata } from "next";
import { Suspense } from "react";

import {
	ListingsRow,
	ListingsRowSkeleton,
} from "@/components/Listing/ListingsRow/ListingsRow";

import { ListingsContainer } from "@/components/Listing/ListingsContainer";

export const metadata: Metadata = {
	description:
		"Welcome to Airbnb Clone, your go-to platform for booking unique accommodations around the world.",
};

export default function Home() {
	return (
		<div className="page-container">
			<ListingsContainer>
				<div className="space-y-4">
					<Suspense fallback={<ListingsRowSkeleton />}>
						<AvailableListingsForSimilarDates />
					</Suspense>
				</div>
			</ListingsContainer>
		</div>
	);
}

async function AvailableListingsForSimilarDates() {
	const listings = await getListings();

	return (
		<ListingsRow title="Available for similar dates">
			{listings.map((listing) => (
				<CarouselItem
					key={`${listing.id}`}
					className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 2xl:basis-1/7"
				>
					<Listing listing={listing} rating="4.76" />
				</CarouselItem>
			))}
		</ListingsRow>
	);
}
