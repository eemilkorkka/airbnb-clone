import {
	Carousel,
	CarouselItem,
	CarouselContent,
} from "@/components/ui/carousel";

import Image from "next/image";
import { Button } from "../../ui/button";
import { ArrowRight } from "lucide-react";
import { CarouselButtons } from "./CarouselButtons";
import { Listing, ListingSkeleton } from "../Listing";
import Link from "next/link";
import { Listing as ListingType } from "@/types/Listing";

interface ListingsRowProps {
	listings: ListingType[];
	title: string;
}

export const ListingsRow = ({ listings, title }: ListingsRowProps) => {
	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<span className="text-xl font-semibold block">{title}</span>
					<Button
						variant="secondary"
						size="icon"
						className="rounded-full"
					>
						<ArrowRight />
					</Button>
				</div>
				<div id="carousel-buttons" className="flex gap-2"></div>
			</div>
			<Carousel
				opts={{
					align: "start",
					slidesToScroll: 2,
					containScroll: "trimSnaps",
					dragFree: true,
				}}
			>
				<CarouselContent className="flex">
					{listings.map((listing) => (
						<CarouselItem
							key={`${listing.id}`}
							className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 2xl:basis-1/7"
						>
							<Listing listing={listing} rating="4.76" />
						</CarouselItem>
					))}
					<SeeAll
						href="#"
						photos={[
							listings[0].photos[0].url,
							listings[1].photos[0].url,
							listings[2].photos[0].url,
						]}
					/>
				</CarouselContent>
				<CarouselButtons />
			</Carousel>
		</div>
	);
};

export const ListingsRowSkeleton = () => {
	return (
		<div aria-label="Loading listings">
			<div
				className="h-8 w-56 bg-muted rounded-md mb-4"
				aria-hidden="true"
			></div>
			<div
				className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4"
				aria-hidden="true"
			>
				<ListingSkeleton />
				<ListingSkeleton />
				<ListingSkeleton className="hidden sm:block" />
				<ListingSkeleton className="hidden md:block" />
				<ListingSkeleton className="hidden lg:block" />
				<ListingSkeleton className="hidden xl:block" />
				<ListingSkeleton className="hidden 2xl:block" />
			</div>
		</div>
	);
};

export const SeeAll = ({
	href,
	photos,
}: {
	href: string;
	photos: string[];
}) => {
	return (
		<CarouselItem className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 2xl:basis-1/7">
			<Link href={href}>
				<div className="rounded-3xl shadow-xl aspect-square w-[229.7px] h-[229.7px] flex flex-col items-center justify-center">
					<div className="relative w-full h-40">
						<Image
							key={photos[0]}
							src={photos[0]}
							alt="See all"
							width={78}
							height={78}
							className="aspect-square absolute top-15 left-12 -rotate-8 z-10 object-cover rounded-lg border-4 border-white shadow-lg"
						/>
						<Image
							key={photos[1]}
							src={photos[1]}
							alt="See all"
							width={78}
							height={78}
							className="aspect-square absolute top-10 rotate-8 z-9 right-12 object-cover rounded-lg border-4 border-white shadow-lg"
						/>
						<Image
							key={photos[2]}
							src={photos[2]}
							alt="See all"
							width={78}
							height={78}
							className="aspect-square absolute top-7 left-15 opacity-80 -rotate-6 object-cover rounded-lg border-4 border-white shadow-lg"
						/>
					</div>
					<p className="font-semibold">See all</p>
				</div>
			</Link>
		</CarouselItem>
	);
};
