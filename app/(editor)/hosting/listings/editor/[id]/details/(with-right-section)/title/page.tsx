import { getListingById } from "@/api/listings";
import { Title } from "@/components/Listing/Editor/Title";
import { getClaims } from "@/lib/claims";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Title"
}

export default async function EditTitlePage({ params }: { params: Promise<{ id: string }> }) {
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
            <Title title={listing.title} />
        </div>
    );
}