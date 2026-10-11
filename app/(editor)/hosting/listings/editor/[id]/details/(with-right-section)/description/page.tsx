import { getListingById } from "@/api/listings";
import { Description } from "@/components/Listing/Editor/pages/Description";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Description",
};

export default async function EditDescriptionPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const [, resolvedParams] = await Promise.all([requireUser(), params]);
	const { id } = resolvedParams;

	const description = await getListingById(id).then(
		(listing) => listing.description,
	);

	return (
		<div className="h-full">
			<Description description={description} />
		</div>
	);
}
