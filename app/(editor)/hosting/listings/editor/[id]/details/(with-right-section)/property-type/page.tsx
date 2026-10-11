import { getListingById } from "@/api/listings";
import { PropertyType } from "@/components/Listing/Editor/pages/PropertyType";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Property type",
};

export default async function EditPropertyTypePage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	await requireUser();

	const listing = await getListingById(id);

	return (
		<div className="h-full">
			<PropertyType
				key={`${listing.structure}-${listing.privacyType}`}
				structure={listing.structure}
				privacyType={listing.privacyType}
				beds={listing.beds}
				bathrooms={listing.bathrooms}
			/>
		</div>
	);
}
