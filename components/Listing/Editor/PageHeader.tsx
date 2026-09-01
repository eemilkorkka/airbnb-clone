"use client";

import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { useWindowSize } from "@uidotdev/usehooks";

interface PageHeaderProps {
	title: string;
	description?: string;
	listingId: string;
	children?: React.ReactNode;
}

export const PageHeader = ({
	title,
	description,
	listingId,
	children,
}: PageHeaderProps) => {
	const { width } = useWindowSize();

	return (
		<div className="space-y-4">
			<div className="flex items-center gap-4">
				<div className="lg:hidden">
					<ReturnBackButton
						href={
							width && width < 1088
								? `/hosting/listings/editor/${listingId}/details`
								: undefined
						}
					/>
				</div>
				<h1 className="font-semibold text-xl sm:text-3xl">{title}</h1>
				{children}
			</div>
			{description && (
				<p className="text-muted-foreground">{description}</p>
			)}
		</div>
	);
};
