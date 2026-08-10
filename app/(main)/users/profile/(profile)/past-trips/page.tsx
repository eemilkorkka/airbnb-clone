import { requireUser } from "@/lib/claims";

export default async function PastTripsPage() {
	await requireUser();

	return <div>yes</div>;
}
