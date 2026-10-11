import { getListingById } from "@/api/listings";
import { Pricing } from "@/components/Listing/Editor/pages/Pricing";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Pricing",
};

export default async function EditPricingPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	await requireUser();

	const listing = await getListingById(id);

	return (
		<div className="h-full">
			<Pricing
				country={listing.location.country}
				weekdayPrice={listing.priceWeekday}
				weekendPrice={listing.priceWeekend}
			/>
		</div>
	);
}
