import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { Ellipsis, Heart, Home } from "lucide-react";

import {
    Map,
    MapControls,
    MapMarker,
    MarkerContent,
    MarkerPopup
} from "@/components/ui/map";

import { getWishlistById } from "@/api/wishlists";
import { getSession } from "@/lib/session";
import { notFound, redirect } from "next/navigation";
import { Listing } from "@/components/Listing/Listing";
import { ListingMapPopup } from "@/components/Listing/Map/ListingMapPopup";
import Link from "next/link";
import { getClaims } from "@/lib/claims";

export default async function WishlistPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        redirect("/login");
    }

    if (!claimsData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    const wishlist = await getWishlistById(id, session.access_token);

    if (!wishlist) {
        notFound();
    }

    return (
        <div className="flex h-screen">
            <div className="flex-2 max-w-5xl p-4">
                <div className="flex items-center justify-between">
                    <ReturnBackButton variant="ghost" href="/wishlists" />
                    <Button variant="ghost" className="rounded-full size-10">
                        <Ellipsis className="size-5" />
                    </Button>
                </div>
                <div className="px-2 space-y-8">
                    <h1 className="text-2xl font-bold">{wishlist.title}</h1>
                    {wishlist.listings.length > 0 ? wishlist.listings.map((listing) => (
                        <Listing
                            key={listing.id}
                            listing={listing}
                            rating="4.75"
                        />
                    )) : (
                        <div className="space-y-4">
                            <p className="text-xl">No saves yet</p>
                            <p>As you search, click the heart icon to save your favorite places and Experiences to a wishlist.</p>
                            <Link href="/">
                                <Button className="p-5">Start exploring</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex-1">
                <Card className="w-full h-full p-0 rounded-none">
                    <Map center={[wishlist.listings[0]?.location.longitude ?? 0, wishlist.listings[0]?.location.latitude ?? 0]} zoom={wishlist.listings.length > 0 ? 11 : 1}>
                        <MapControls position="top-right" />
                        {wishlist.listings.length > 0 && wishlist.listings.map((listing) => (
                            <MapMarker longitude={listing.location.longitude} latitude={listing.location.latitude} key={listing.id}>
                                <MarkerContent>
                                    <div className="relative flex items-center justify-center bg-white size-10 rounded-full">
                                        <Home className="text-black" />
                                        <Heart className="absolute text-red-500 size-4 -top-1 right-0" fill="red" />
                                    </div>
                                </MarkerContent>
                                <MarkerPopup className="p-0 rounded-xl overflow-hidden max-w-80 w-80 border-none" closeButton={true}>
                                    <ListingMapPopup listing={listing} />
                                </MarkerPopup>
                            </MapMarker>
                        ))}
                    </Map>
                </Card>
            </div>
        </div>
    );
}