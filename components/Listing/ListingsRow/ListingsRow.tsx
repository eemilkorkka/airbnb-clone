import { Carousel, CarouselContent } from "@/components/ui/carousel";
import { Button } from "../../ui/button";
import { ArrowRight } from "lucide-react";
import { CarouselButtons } from "./CarouselButtons";
import { ListingSkeleton } from "../Listing";

interface ListingsRowProps {
	children: React.ReactNode;
	title: string;
}

export const ListingsRow = ({ children, title }: ListingsRowProps) => {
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
					slidesToScroll: 4,
					containScroll: "trimSnaps",
				}}
			>
				<CarouselContent className="flex">{children}</CarouselContent>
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
