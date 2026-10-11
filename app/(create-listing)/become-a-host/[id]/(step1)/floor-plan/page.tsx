import { FloorPlan } from "@/components/CreateListing/Step1/FloorPlan";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";
import { ViewTransition } from "react";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Select the total guests",
};

export default async function FloorPlanPage() {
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
			<div className="max-w-xl w-full flex flex-col justify-center">
				<div className="space-y-2">
					<h1 className="text-3xl font-semibold">
						Share some basics about your place
					</h1>
					<p className="text-lg text-muted-foreground">
						You&apos;ll add more details later, like bed types.
					</p>
				</div>
				<FloorPlan />
			</div>
		</ViewTransition>
	);
}
