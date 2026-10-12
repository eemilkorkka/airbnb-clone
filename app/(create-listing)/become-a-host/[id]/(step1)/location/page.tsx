import { ViewTransition } from "react";
import { Location } from "@/components/CreateListing/Step1/Location";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Enter the location",
};

export default async function LocationPage() {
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
			<div className="space-y-2">
				<h1 className="text-3xl font-semibold">
					Where is your place located?
				</h1>
				<p className="text-lg text-muted-foreground">
					Your address is only shared with guests after they&apos;ve
					made a reservation.
				</p>
			</div>
			<Location />
		</ViewTransition>
	);
}
