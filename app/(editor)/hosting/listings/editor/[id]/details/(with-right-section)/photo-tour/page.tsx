import { getListingById } from "@/api/listings";
import { PhotoTour } from "@/components/Listing/Editor/PhotoTour";
import { getClaims } from "@/lib/claims";
import { ListingPhoto } from "@/types/Photo";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Photo tour"
}


export default async function EditPhotosPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const claimsData = await getClaims();

    if (!claimsData?.claims) {
        redirect("/login")
    }

    if (!claimsData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    const photos: ListingPhoto[] = await getListingById(id).then(listing => listing.photos);
    
    return (
        <div>
            <PhotoTour photos={photos} />
        </div>
    );
}