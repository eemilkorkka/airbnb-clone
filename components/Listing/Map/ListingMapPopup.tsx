"use client";

import { Button } from "@/components/ui/button";

import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";

import { useSavedListings } from "@/context/SavedListingsContext";

import { Listing } from "@/types/Listing";
import { Heart } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { startTransition } from "react";
import { unsaveListing } from "@/app/actions/wishlist/unsaveListing";
import { saveListing } from "@/app/actions/wishlist/saveListing";

interface ListingMapPopupProps {
	wishlistId: string;
	listing: Listing;
}

export const ListingMapPopup = ({
	wishlistId,
	listing,
}: ListingMapPopupProps) => {
	const { savedListingIds, optimisticSave, optimisticUnsave } =
		useSavedListings();
	const isSaved = savedListingIds?.has(listing.id);

	const handleSaveClick = async () => {
		if (isSaved) {
			startTransition(async () => {
				optimisticUnsave(listing.id);
				await unsaveListing(listing.id);
			});
		} else {
			startTransition(async () => {
				optimisticSave(listing.id);
				await saveListing(wishlistId, listing.id);
			});
		}
	};

	return (
		<div className="relative">
			<Carousel>
				<CarouselContent className="relative m-0">
					{listing.photos.map((photo) => (
						<CarouselItem key={photo.id} className="h-50 p-0">
							<Image
								src={photo.url}
								alt="Listing photo"
								width={400}
								height={300}
								sizes="(max-width: 768px) 100vw, 50vw"
								className="w-full h-full object-cover"
							/>
						</CarouselItem>
					))}
					<Button
						variant="secondary"
						size="icon-lg"
						className="absolute top-2.5 right-14 rounded-full hover:bg-background"
						onClick={handleSaveClick}
					>
						<Heart
							className={cn(
								"size-4.5",
								isSaved && "fill-current text-red-500",
							)}
						/>
					</Button>
				</CarouselContent>
				<CarouselNext className="right-4" />
				<CarouselPrevious className="left-4" />
			</Carousel>
			<div className="p-4">
				<p className="text-base">{listing.title}</p>
				<div className="text-muted-foreground text-base">
					{listing.guests} guests · {listing.beds} beds ·{" "}
					{listing.bathrooms} bathrooms
				</div>
			</div>
		</div>
	);
};
