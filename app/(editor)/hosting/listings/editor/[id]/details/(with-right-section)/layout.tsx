import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";
import { LeftSidebar } from "@/components/Listing/Editor/pages/LeftSidebar";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: {
		template: "%s - Listing Editor - Airbnb Clone",
		default: "Photo tour",
	},
};

export default async function ListingEditorLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ id: string }>;
}>) {
	const { id } = await params;

	return (
		<>
			<Header>
				<HostingNav />
			</Header>
			<div className="flex h-[calc(100vh-100px)] overflow-hidden sm:mt-25">
				<div className="hidden lg:flex">
					<LeftSidebar id={id} />
				</div>
				<section className="w-full overflow-y-auto pt-12">
					{children}
				</section>
			</div>
		</>
	);
}
