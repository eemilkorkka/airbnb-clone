import { getListingById } from "@/api/listings";
import { PropertyType } from "@/components/Listing/Editor/PropertyType";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";

export default async function EditPropertyTypePage({ params }: { params: Promise<{ id: string }> }) {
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
            <PropertyType
                key={`${listing.structure}-${listing.privacyType}`}
                structure={listing.structure}
                privacyType={listing.privacyType}
            />
        </div>
    );
}