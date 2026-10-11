import { ViewTransition } from "react";
import { Metadata } from "next";
import { Photos } from "@/components/CreateListing/Step2/Photos/Photos";
import { requireUser } from "@/lib/claims";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Add photos of your place",
};

export default async function PhotosPage() {
	await requireUser();

	return (
		<ViewTransition
			enter={{
				"nav-forward": "nav-forward",
				"nav-back": "nav-back",
				default: "none",
			}}
			exit={{
				"nav-forward": "nav-forward",
				"nav-back": "nav-back",
				default: "none",
			}}
		>
			<div className="w-full max-w-3xl">
				<Photos />
			</div>
		</ViewTransition>
	);
}
