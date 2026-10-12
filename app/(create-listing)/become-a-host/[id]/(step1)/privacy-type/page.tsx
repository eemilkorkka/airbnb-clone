import { ViewTransition } from "react";
import { PrivacyType } from "@/components/CreateListing/Step1/PrivacyType";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// instant = false: kept intentionally because this route requires authentication before rendering.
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
