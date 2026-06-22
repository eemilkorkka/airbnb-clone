import { getListingById } from "@/api/listings";
import { PhotoGrid } from "@/components/Listing/PhotoGrid";
import { Avatar } from "@/components/User/Avatar";
import { Button } from "@/components/ui/button";
import { Heart, Share } from "lucide-react";
import { formatDistance } from 'date-fns';
import { ALL_AMENITIES } from "@/constants/amenities";
import { ReservationCard } from "@/components/Listing/ReservationCard";

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const listing = await getListingById(id);

    return (
        <div className="md:py-10 md:px-12">
            <div className="space-y-6 max-w-6xl w-full mx-auto">
                <div className="hidden md:flex justify-between items-center">
                    <h1 className="text-2xl font-semibold">{listing.title}</h1>
                    <div>
                        <Button variant="ghost">
                            <Share />
                            <span className="underline">Share</span>
                        </Button>
                        <Button variant="ghost">
                            <Heart />
                            <span className="underline">Save</span>
                        </Button>
                    </div>
                </div>
                <PhotoGrid photos={listing.photos} />
                <div className="flex">
                    <div className="flex-2 ">
                        <div className="pb-6">
                            <h2 className="text-xl font-semibold">Entire rental unit in {listing.location.city}, {listing.location.country}</h2>
                            <p>{listing.guests} guests · {listing.beds} beds · {listing.bathrooms} bathrooms</p>
                        </div>
                        <div>
                            <div className="py-6 border-t border-border flex gap-6 items-center">
                                <Avatar href={`/users/${listing.host.id}`} user={listing.host} size="lg" />
                                <div className="font-semibold">
                                    Hosted by {listing.host.firstName}
                                    <div className="font-normal text-sm text-muted-foreground">
                                        {formatDistance(new Date(), listing.host.createdAt)} hosting
                                    </div>
                                </div>
                            </div>
                            <p className="border-t py-6 border-border whitespace-pre-line">{listing.description}</p>
                            <div className="border-t py-6 border-border space-y-4">
                                <h2 className="text-xl font-semibold">What this place offers</h2>
                                <div className="grid grid-cols-2">
                                    {listing.amenities.slice(0, 10).map((amenity) => (
                                        <div key={amenity} className="flex gap-4 w-1/2 py-2 whitespace-nowrap">
                                            <div>{ALL_AMENITIES.find(a => a.title === amenity)?.icon}</div>
                                            {amenity}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 ml-25">
                        <ReservationCard />
                    </div>
                </div>
            </div>
        </div>
    );
}