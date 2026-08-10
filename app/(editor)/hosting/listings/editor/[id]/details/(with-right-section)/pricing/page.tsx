import { getListingById } from "@/api/listings";
import { Pricing } from "@/components/Listing/Editor/Pricing";
import { requireUser } from "@/lib/claims";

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
