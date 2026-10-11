import { ViewTransition } from "react";
import { PrivacyType } from "@/components/CreateListing/Step1/PrivacyType";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Choose the type of place you have",
};

export default async function PrivacyTypePage() {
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
			<h1 className="text-3xl font-semibold">
				What type of place will guests have?
			</h1>
			<PrivacyType />
		</ViewTransition>
	);
}
