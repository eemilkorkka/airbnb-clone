"use client";

import { CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { createPortal } from "react-dom";
import { useIsMounted } from "@/hooks/useIsMounted";
import { usePortalTarget } from "@/hooks/usePortalTarget";

export const CarouselButtons = () => {
	const isMounted = useIsMounted();
	const container = usePortalTarget("carousel-buttons");

	if (!isMounted) {
		return null;
	}

	return (
		container &&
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
