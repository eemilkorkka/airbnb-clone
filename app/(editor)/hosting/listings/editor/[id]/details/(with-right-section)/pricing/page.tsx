import { getListingById } from "@/api/listings";
import { Pricing } from "@/components/Listing/Editor/Pricing";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";

export default async function EditPricingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const claimsData = await getClaims();

    if (!claimsData?.claims) {
        redirect("/login")
    }

    if (!claimsData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    const listing = await getListingById(id);

    return (
        <div className="h-full">
            <Pricing
                country={listing.location.country}
                weekdayPrice={listing.priceWeekday}
                weekendPrice={listing.priceWeekend}
            />
        </div>
    );
}