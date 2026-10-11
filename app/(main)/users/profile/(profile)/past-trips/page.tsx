import { requireUser } from "@/lib/claims";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export default async function PastTripsPage() {
	await requireUser();

	return <div>yes</div>;
}
