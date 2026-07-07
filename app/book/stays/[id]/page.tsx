import { getBookingConfirmationByListingId } from "@/api/listings";
import { ConfirmReservation } from "@/components/Listing/Reservation/ConfirmReservation";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { getClaims } from "@/lib/claims";
import { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Confirm reservation",
    description: "Confirm your reservation details before finalizing your booking.",
}

export default async function ConfirmReservationPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const claimsData = await getClaims();

    if (!claimsData?.claims) {
        redirect("/login")
    }

    if (!claimsData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }
    
    const confirmationDetails = await getBookingConfirmationByListingId(id);

    if (!confirmationDetails) {
        notFound();
    }

    return (
        <div className="space-y-6 max-w-6xl w-full mx-auto">
            <div className="flex gap-6 items-center">
                <ReturnBackButton href={`/rooms/${id}`} />
                <h1 className="text-xl md:text-3xl font-semibold">Confirm reservation</h1>
            </div>
            <ConfirmReservation confirmationDetails={confirmationDetails} />
        </div>
    );
}