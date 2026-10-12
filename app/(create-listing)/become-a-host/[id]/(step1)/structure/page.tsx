import { ViewTransition } from "react";
import { Structure } from "@/components/CreateListing/Step1/Structure";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Choose your property type",
};

export default async function StructurePage() {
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
				Which of these best describes your place?
			</h1>
			<Structure />
		</ViewTransition>
	);
}
