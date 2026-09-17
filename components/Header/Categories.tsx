"use client";

import globe from "../../public/airbnb/globe.avif";
import home from "../../public/airbnb/house.avif";
import balloon from "../../public/airbnb/balloon.avif";
import bell from "../../public/airbnb/bell.avif";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useHeaderContext } from "@/context/HeaderContext";
import { useIsMounted } from "@/hooks/useIsMounted";

const CATEGORIES = [
	{
		id: 0,
		label: "All",
		image: globe,
	},
	{
		id: 1,
		label: "Homes",
		image: home,
	},
	{
		id: 2,
		label: "Experiences",
		image: balloon,
	},
	{
		id: 3,
		label: "Services",
		image: bell,
	},
];

// Not functional, purely for visual purposes.

export const Categories = () => {
	const activeItemRef = useRef<HTMLButtonElement | null>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const [underlinePos, setUnderLinePos] = useState({ left: 0, width: 0 });
	const isMounted = useIsMounted();
	const { isMinimized, pathname, params } = useHeaderContext();

	const isListingPage = pathname === `/rooms/${params.id}`;
	const show = isListingPage || pathname === "/";

	useEffect(() => {
		if (activeItemRef.current) {
			setUnderLinePos({
				left: activeItemRef.current.offsetLeft,
				width: activeItemRef.current.offsetWidth,
			});
		}
	}, [activeIndex, isMinimized]);

	return (
		show && (
			<div
				className={cn(
					"hidden sm:flex relative md:absolute md:left-1/2 md:-translate-x-1/2 gap-6 -top-50 md:transition-[top] md:duration-300 md:ease-in-out",
					{ "top-0 md:top-4": !isMinimized },
				)}
			>
				{CATEGORIES.map((category) => (
					<button
						ref={activeIndex === category.id ? activeItemRef : null}
						key={category.id}
						data-header-category="true"
						className="flex items-center hover:cursor-pointer shrink-0"
						onClick={() => setActiveIndex(category.id)}
					>
						<Image
							src={category.image}
							alt={category.label}
							width={56}
							height={56}
							className="max-w-14 max-h-14 rounded-full"
							loading="eager"
						/>
						<p
							className={cn(
								"font-semibold",
								category.id === activeIndex
									? "text-primary"
									: "text-muted-foreground",
							)}
						>
							{category.label}
						</p>
					</button>
				))}
				{isMounted && (
					<div
						className="h-0.5 bg-primary absolute bottom-0 transition-all duration-300 ease-in-out"
						style={{
							left: underlinePos.left,
							width: underlinePos.width,
						}}
					></div>
				)}
			</div>
		)
	);
};
