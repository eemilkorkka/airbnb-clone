import { getOwnListings } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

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
        <div className="max-w-[1800px] mx-auto py-12">
            <div className="space-y-8">
                <h1 className="text-3xl font-semibold">Your listings</h1>
                <div className="flex flex-wrap gap-4">
                    {listings?.map((listing) => {
                        const coverPhoto = listing.photos.find(photo => photo.isCover)?.url;

                        return (
                            <div key={listing.id} className="space-y-4 hover:cursor-pointer w-full max-w-[380px]">
                                <div className="relative">
                                    {coverPhoto ? (
                                        <Image
                                            src={coverPhoto}
                                            width={230}
                                            height={230}
                                            alt="wishlist"
                                            className="rounded-3xl aspect-square object-cover w-full h-auto"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    ) : (
                                        <div className="rounded-3xl aspect-square bg-foreground/20 w-full" />
                                    )}
                                    {!listing.isCompleted && (
                                        <Badge variant="secondary" className="absolute top-4 left-4 p-4 flex items-center justify-center gap-2">
                                            <div data-icon="inline-start" className="ml-2 size-2 bg-orange-500 rounded-full"></div>
                                            In progress
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex flex-col items-start">
                                    <p className="font-semibold">{listing.title ?? `Your listing started ${format(new Date(listing.createdAt), "PPP")}`}</p>
                                    {listing.location && <div className="text-muted-foreground">Home in {listing.location.city}, {listing.location.country}</div>}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}