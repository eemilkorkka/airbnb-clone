import Image from "next/image";
import { Star } from "lucide-react";
import Link from "next/link";
import { Listing as ListingType } from "@/types/Listing";
import { cn, getCurrencySymbol } from "@/lib/utils";
import { SaveButton } from "./SaveButton";

interface ListingProps {
	listing: ListingType;
	rating: string;
}

export const Listing = ({ listing, rating }: ListingProps) => {
	const currency = getCurrencySymbol(listing.location.country);

	return (
		<Link href={`/rooms/${listing.id}`} className="inline-block w-fit">
			<div className="space-y-2 w-fit">
				<div className="relative">
					<Image
						src={
							listing.photos.find((photo) => photo.isCover)
								?.url ?? ""
						}
						width={230}
						height={230}
						alt="listing"
						sizes="(max-width: 768px) 100vw, 50vw"
						className="rounded-3xl aspect-square object-cover"
					/>
					<SaveButton
						listingId={listing.id}
						location={`${listing.location.city}, ${listing.location.country}`}
						iconOnly={true}
						iconProps={{ fill: "black" }}
					/>
				</div>
				<div>
					<div className="font-medium text-sm">{listing.title}</div>
					<div className="flex items-center gap-2 text-sm text-zinc-600">
						<span>
							{listing.beds} bed{listing.beds > 1 ? "s" : ""}
						</span>
						<span>&middot;</span>
						<span>Individual host</span>
					</div>
					<div className="flex items-center gap-2 text-sm text-zinc-600">
						<span>
							{currency}
							{listing.priceWeekday} - {currency}
							{listing.priceWeekend} / night
						</span>
						<span>&middot;</span>
						<span className="flex items-center gap-1">
							<Star size="12" className="fill-zinc-500" />{" "}
							{rating}
						</span>
					</div>
				</div>
			</div>
		</Link>
	);
};

export const ListingSkeleton = ({ className }: { className?: string }) => {
	return (
		<div className={cn("space-y-2 w-full h-full", className)}>
			<div className="w-56 h-56 bg-muted rounded-3xl aspect-square"></div>
			<div className="w-40 h-4 bg-muted rounded-full"></div>
			<div className="w-20 h-4 bg-muted rounded-full"></div>
		</div>
	);
};
