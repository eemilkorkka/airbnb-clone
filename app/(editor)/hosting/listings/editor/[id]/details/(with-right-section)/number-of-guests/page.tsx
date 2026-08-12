import { getListingById } from "@/api/listings";
import { Guests } from "@/components/Listing/Editor/pages/Guests";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Number of guests",
};

export default async function EditGuestsCountPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	await requireUser();

	const guests = await getListingById(id).then((listing) => listing.guests);

	return (
		<div className="h-full">
			<Guests guestsCount={guests} />
		</div>
	);
}
