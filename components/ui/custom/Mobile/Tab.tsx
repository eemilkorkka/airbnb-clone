"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface TabProps {
	title: string;
	href: string;
	icon: React.ReactNode;
	activeIconClassName?: string;
}

export const Tab = ({ title, href, icon, activeIconClassName }: TabProps) => {
	const pathname = usePathname();
	const isActive = pathname === href;

	return (
		<Link
			href={href}
			key={title}
			className={cn(
				"flex flex-col items-center text-xs gap-1",
				isActive ? "text-rose-600" : "text-muted-foreground",
			)}
		>
			<div className={cn(isActive && activeIconClassName)}>{icon}</div>
			{title}
		</Link>
	);
};
