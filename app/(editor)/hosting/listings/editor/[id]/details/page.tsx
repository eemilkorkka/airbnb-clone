import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";
import { DetailsPageWrapper } from "@/components/Listing/Editor/DetailsPageWrapper";
import { LeftSidebar } from "@/components/Listing/Editor/pages/LeftSidebar";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { DeleteListingButton } from "@/components/Listing/Editor/DeleteListingButton";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function DetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	return (
		<DetailsPageWrapper>
			<div>
				<Header>
					<HostingNav />
				</Header>
				<div className="flex flex-col sm:h-[calc(100vh-100px)] overflow-hidden">
					<div className="px-4 py-8 flex sm:hidden items-center justify-between">
						<ReturnBackButton href="/hosting/listings" />
						<h1 className="text-lg font-semibold">
							Listing editor
						</h1>
						<DeleteListingButton listingId={id} />
					</div>
					<section className="w-full overflow-y-auto">
						<LeftSidebar id={id} />
					</section>
				</div>
			</div>
		</DetailsPageWrapper>
	);
}
