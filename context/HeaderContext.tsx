"use client";

import { Params } from "next/dist/server/request/params";
import { useParams, usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

interface HeaderContextType {
	isMinimized: boolean;
	setIsMinimized: React.Dispatch<React.SetStateAction<boolean>>;
	scrollY: number;
	pathname: string;
	params: Params;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export const useHeaderContext = () => {
	const context = useContext(HeaderContext);

	if (!context) {
		throw new Error(
			"useHeaderContext must be used within a HeaderProvider",
		);
	}

	return context;
};

export const HeaderProvider = ({ children }: { children: React.ReactNode }) => {
	const params = useParams();
	const pathname = usePathname();

	// const isListingPage = pathname === `/rooms/${params.id}`;
	// const isSearchPage = pathname.startsWith("/search");
	const [windowScrollY, setWindowScrollY] = useState(0);

	useEffect(() => {
		let ticking = false;

		const handleScroll = () => {
			if (ticking) return;

			ticking = true;

			requestAnimationFrame(() => {
				setWindowScrollY(window.scrollY);
				ticking = false;
			});
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollY = windowScrollY ?? 0;
	const [isMinimized, setIsMinimized] = useState(pathname !== "/");

	return (
		<HeaderContext.Provider
			value={{
				isMinimized,
				setIsMinimized,
				pathname,
				params,
				scrollY,
			}}
		>
			{children}
		</HeaderContext.Provider>
	);
};
