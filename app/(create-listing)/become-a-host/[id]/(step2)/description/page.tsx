import { ViewTransition } from "react";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";
import { Description } from "@/components/CreateListing/Step2/Description";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Describe your place",
};

export default async function DescriptionPage() {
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
			<div className="h-full max-w-xl w-full space-y-6">
				<div className="space-y-2">
					<h1 className="text-3xl font-semibold">
						Create your description
					</h1>
					<p className="text-lg text-muted-foreground">
						Share what makes your place special.
					</p>
				</div>
				<Description />
			</div>
		</ViewTransition>
	);
}
