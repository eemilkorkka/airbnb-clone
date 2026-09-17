"use client";

import { useEffect, useRef, useState } from "react";
import { HeaderSearch } from "./HeaderSearch";
import { cn } from "@/lib/utils";
import { useHeaderContext } from "@/context/HeaderContext";
import { HeaderOverlay } from "./HeaderOverlay";
import { useParams } from "next/navigation";

export type TabId = "first" | "second" | "third" | null;

export const HeaderSearchContainer = () => {
	const params = useParams();
	const [activeTabId, setActiveTabId] = useState<TabId>(null);
	const [activeTabEl, setActiveTabEl] = useState<HTMLDivElement | null>(null);
	const [hoveredOption, setHoveredOption] = useState<TabId>(null);

	const { isMinimized, setIsMinimized, pathname, scrollY } =
		useHeaderContext();

	const isListingPage = pathname === `/rooms/${params.id}`;
	const isSearchPage = pathname.startsWith("/search");
	const isUserPage = pathname.startsWith("/users");

	const activeTabIdRef = useRef<TabId>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const firstRef = useRef<HTMLDivElement>(null);
	const secondRef = useRef<HTMLDivElement>(null);
	const thirdRef = useRef<HTMLDivElement>(null);

	const refMap: Record<
		NonNullable<TabId>,
		React.RefObject<HTMLDivElement | null>
	> = {
		first: firstRef,
		second: secondRef,
		third: thirdRef,
	};

	const handleOptionClick = (id: TabId) => {
		activeTabIdRef.current = id;
		setActiveTabId(id);
		setActiveTabEl(id ? (refMap[id].current ?? null) : null);
		setIsMinimized(false);
	};

	const handleOptionHover = (id: TabId) => {
		setHoveredOption(id);
	};

	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (
				event.target instanceof Element &&
				event.target.closest('[data-header-category="true"]')
			)
				return;
			if (containerRef.current?.contains(event.target as Node)) return;

			activeTabIdRef.current = null;
			setActiveTabId(null);
			setActiveTabEl(null);
		};

		document.addEventListener("mousedown", handleOutsideClick);
		return () =>
			document.removeEventListener("mousedown", handleOutsideClick);
	}, [isListingPage, isSearchPage]);

	useEffect(() => {
		const MINIMIZE_AT = 30; // px scrolled down before minimizing
		const EXPAND_AT = 8; // px scrolled up before expanding again

		if (isListingPage || isSearchPage || isUserPage) return;

		setIsMinimized((prev) => {
			if (activeTabIdRef.current) return false;
			if (!prev && scrollY > MINIMIZE_AT) return true;
			if (prev && scrollY < EXPAND_AT) return false;
			return prev;
		});
	}, [isListingPage, isSearchPage, isUserPage, scrollY]);

	if (pathname !== "/" && !isSearchPage && !isListingPage) return null;

	return (
		<div
			ref={containerRef}
			className={cn(
				"hidden sm:flex w-full items-center rounded-full border relative left-1/2 -translate-x-1/2 transition-all duration-400 ease-in-out",
				isMinimized
					? "min-w-100 max-w-112.5 hover:shadow-lg -translate-y-21 md:-translate-y-19"
					: "max-w-3xl",
				activeTabId ? "bg-neutral-200" : "shadow-md",
			)}
		>
			<HeaderSearch
				firstRef={firstRef}
				secondRef={secondRef}
				thirdRef={thirdRef}
				activeTabId={activeTabId}
				activeTabEl={activeTabEl}
				isMinimized={isMinimized}
				onSearchOptionClick={(id) => handleOptionClick(id)}
				onSearchOptionHover={(id) => handleOptionHover(id)}
				hoveredOption={hoveredOption}
			/>

			<HeaderOverlay activeTabId={activeTabId} />
		</div>
	);
};
