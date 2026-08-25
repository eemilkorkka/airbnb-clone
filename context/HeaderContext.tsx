"use client";

import { useWindowScroll } from "@uidotdev/usehooks";
import { useParams, usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

interface HeaderContextType {
	isMinimized: boolean;
	setIsMinimized: React.Dispatch<React.SetStateAction<boolean>>;
	scrollY: number;
	isListingPage?: boolean;
	isSearchPage?: boolean;
	pathname: string;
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

export const HeaderProviderWrapper = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const pathname = usePathname();

	return (
		<HeaderProvider key={pathname} pathname={pathname}>
			{children}
		</HeaderProvider>
	);
};

const HeaderProvider = ({
	children,
	pathname,
}: {
	children: React.ReactNode;
	pathname: string;
}) => {
	const params = useParams();

	const isListingPage = pathname === `/rooms/${params.id}`;
	const isSearchPage = pathname.startsWith("/search");
	const [{ y: windowScrollY }] = useWindowScroll();
	const scrollY = windowScrollY ?? 0;
	const [isMinimized, setIsMinimized] = useState(
		isListingPage || isSearchPage,
	);

	return (
		<HeaderContext.Provider
			value={{
				isMinimized,
				setIsMinimized,
				isListingPage,
				isSearchPage,
				pathname,
				scrollY,
			}}
		>
			{children}
		</HeaderContext.Provider>
	);
};
