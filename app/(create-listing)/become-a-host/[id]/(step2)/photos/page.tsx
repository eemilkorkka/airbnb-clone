import { ViewTransition } from "react";
import { Metadata } from "next";
import { Photos } from "@/components/CreateListing/Step2/Photos/Photos";
import { requireUser } from "@/lib/claims";

// instant = false: kept intentionally because this route requires authentication before rendering.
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
