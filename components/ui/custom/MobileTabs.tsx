"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type MobileTab = { title: string; href: string; icon: React.ReactNode };

interface MobileTabsProps {
	tabs: MobileTab[];
}

export const MobileTabs = ({ tabs }: MobileTabsProps) => {
	const pathname = usePathname();

	return (
		<nav className="fixed bottom-0 w-full sm:hidden p-3 border boder-t bg-background">
			<div className="flex justify-between max-w-md mx-auto">
				{tabs.map((item) => {
					const isActive = pathname === item.href;

					return (
						<Link
							href={item.href}
							key={item.title}
							className={cn(
								"flex flex-col items-center text-xs gap-1",
								isActive
									? "text-rose-600"
									: "text-muted-foreground",
							)}
						>
							{item.icon}
							{item.title}
						</Link>
					);
				})}
			</div>
		</nav>
	);
};
