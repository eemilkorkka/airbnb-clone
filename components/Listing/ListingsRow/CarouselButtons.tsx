"use client";

import { CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { createPortal } from "react-dom";
import { useIsMounted } from "@/hooks/useIsMounted";

export const CarouselButtons = () => {
	const isMounted = useIsMounted();

	if (!isMounted) {
		return null;
	}

	return (
		document.getElementById("carousel-buttons") &&
		createPortal(
			<>
				<CarouselPrevious
					variant="secondary"
					className="relative left-0 right-0"
				/>
				<CarouselNext
					variant="secondary"
					className="relative left-0 right-0"
				/>
			</>,
			document.getElementById("carousel-buttons") as HTMLElement,
		)
	);
};
