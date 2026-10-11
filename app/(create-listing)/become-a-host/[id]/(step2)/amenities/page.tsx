import { Amenities } from "@/components/CreateListing/Step2/Amenities";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";
import { ViewTransition } from "react";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Choose your amenities",
};

export default async function AmenitiesPage() {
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
			<div className="max-w-xl w-full">
				<h1 className="text-3xl font-semibold">
					Tell guests what your place has to offer
				</h1>
				<Amenities />
			</div>
		</ViewTransition>
	);
}
