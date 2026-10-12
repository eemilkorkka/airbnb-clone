import { PricingForm } from "@/components/CreateListing/Step3/PricingForm";
import { requireUser } from "@/lib/claims";
import { ViewTransition } from "react";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export default async function PricingPage() {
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
			<div className="h-full space-y-6">
				<div className="space-y-2">
					<h1 className="text-3xl font-semibold">
						Now, set your prices
					</h1>
					<p className="text-lg text-muted-foreground">
						These suggestions are based on guest demand for similar
						listings.
					</p>
				</div>
				<PricingForm />
			</div>
		</ViewTransition>
	);
}
