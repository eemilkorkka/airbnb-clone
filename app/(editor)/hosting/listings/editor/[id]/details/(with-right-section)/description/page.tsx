import { getListingById } from "@/api/listings";
import { Description } from "@/components/Listing/Editor/pages/Description";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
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
