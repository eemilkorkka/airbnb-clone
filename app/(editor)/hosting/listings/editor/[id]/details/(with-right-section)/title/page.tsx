import { getListingById } from "@/api/listings";
import { Title } from "@/components/Listing/Editor/pages/Title";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Title",
};

export default async function EditTitlePage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	await requireUser();

	const listing = await getListingById(id);

	return (
		<div className="h-full">
			<Title title={listing.title} />
		</div>
	);
}
