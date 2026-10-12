import { getBookingConfirmationByListingId } from "@/api/listings";
import { ConfirmReservation } from "@/components/Reservation/ConfirmReservation";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Confirm reservation",
	description:
		"Confirm your reservation details before finalizing your booking.",
};

export default async function ConfirmReservationPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	await requireUser();

	const confirmationDetails = await getBookingConfirmationByListingId(id);

	if (!confirmationDetails) {
		notFound();
	}

	return (
		<div className="space-y-6 max-w-6xl w-full mx-auto">
			<div className="flex gap-6 items-center">
				<ReturnBackButton href={`/rooms/${id}`} />
				<h1 className="text-xl md:text-3xl font-semibold">
					Confirm reservation
				</h1>
			</div>
			<Suspense>
				<ConfirmReservation confirmationDetails={confirmationDetails} />
			</Suspense>
		</div>
	);
}
