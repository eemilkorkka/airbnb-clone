import { getOwnListings } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { ListingDialog } from "@/components/Listing/ListingDialog";

export default async function ListingsPage() {
    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        redirect("/login")
    }

    if (!claimsData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    const listings = await getOwnListings(session.access_token);

    return (
        <div className="page-container">
            <div className="space-y-8">
                <h1 className="text-3xl font-semibold">Your listings</h1>
                <div className="flex flex-wrap gap-4">
                    {listings.map((listing) => (
                        <ListingDialog key={listing.id} listing={listing} />
                    ))}
                </div>
            </div>
        </div>
    );
}