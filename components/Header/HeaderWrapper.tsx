"use client";

import { HeaderProvider, useHeaderContext } from "@/context/HeaderContext";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const HeaderWrapper = ({ children }: { children: React.ReactNode }) => {
	const pathname = usePathname();
	return <HeaderProvider key={pathname}>{children}</HeaderProvider>;
};

export const HeaderContainer = ({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) => {
	return (
		<HeaderWrapper>
			<HeaderContent className={className}>{children}</HeaderContent>
		</HeaderWrapper>
	);
};

const HeaderContent = ({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) => {
	const { isMinimized } = useHeaderContext();

	return (
		<header
			className={cn(
				"hidden sm:flex flex-col gap-8 fixed w-full top-0 px-6 md:px-12 py-7 bg-neutral-50 shadow-sm z-50 transition-all duration-400 ease-in-out",
				isMinimized ? "h-25.5" : "h-48",
				className,
			)}
		>
			{children}
		</header>
	);
};
