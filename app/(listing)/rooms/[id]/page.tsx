import { getListingById } from "@/api/listings";
import { PhotoGrid } from "@/components/Listing/PhotoGrid/PhotoGrid";
import { Avatar } from "@/components/User/Avatar";
import { Button } from "@/components/ui/button";
import { Globe, Heart, Languages } from "lucide-react";
import { formatDistance } from 'date-fns';
import { ALL_AMENITIES } from "@/constants/amenities";
import { ReservationCard } from "@/components/Listing/ReservationCard/ReservationCard";
import { ListingMap } from "@/components/Listing/ListingMap";
import { Separator } from "@/components/ui/separator";
import { ProfileCard } from "@/components/Profile/ProfileCard";
import { Metadata } from "next";
import { ReservationCalendar } from "@/components/Listing/ReservationCalendar";
import { ShareButton } from "@/components/Listing/ShareButton";

export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;

    const listing = await getListingById(id);

    return {
        title: listing.title,
        description: listing.description,
    }
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const listing = await getListingById(id);

    return (
        <div className="space-y-6 max-w-6xl w-full mx-auto">
            <div className="hidden md:flex justify-between items-center">
                <h1 className="text-2xl font-semibold">{listing.title}</h1>
                <div>
                    <ShareButton />
                    <Button variant="ghost">
                        <Heart />
                        <span className="underline">Save</span>
                    </Button>
                </div>
            </div>
            <PhotoGrid photos={listing.photos} />
            <div className="flex">
                <div className="flex-2">
                    <div className="divide-y">
                        <div className="py-6">
                            <h2 className="text-xl font-semibold">Entire rental unit in {listing.location.city}, {listing.location.country}</h2>
                            <p>{listing.guests} guests · {listing.beds} beds · {listing.bathrooms} bathrooms</p>
                        </div>
                        <div className="py-6 flex gap-6 items-center">
                            <Avatar href={`/users/${listing.host.id}`} user={listing.host} size="lg" />
                            <div className="font-semibold">
                                Hosted by {listing.host.firstName}
                                <div className="font-normal text-sm text-muted-foreground">
                                    {formatDistance(new Date(), listing.host.createdAt)} hosting
                                </div>
                            </div>
                        </div>
                        <p className="py-6 whitespace-pre-line">{listing.description}</p>
                        <div className="py-6 space-y-4">
                            <h2 className="text-xl font-semibold">What this place offers</h2>
                            <div className="grid grid-cols-2">
                                {listing.amenities.slice(0, 10).map((amenity) => (
                                    <div key={amenity} className="flex gap-4 w-1/2 py-2 whitespace-nowrap">
                                        <div>{ALL_AMENITIES.find(a => a.title === amenity)?.icon}</div>
                                        {amenity}
                                    </div>
                                ))}
                                {listing.amenities.length > 10 && (
                                    <Button variant="secondary" className="mt-4 w-fit p-5">Show all {listing.amenities.length} amenities</Button>
                                )}
                            </div>
                        </div>
                        <div className="py-6 space-y-4">
                            <ReservationCalendar />
                        </div>
                    </div>
                </div>
                <div className="flex-1 ml-25 mt-6">
                    <ReservationCard listing={listing} />
                </div>
            </div>
            <Separator className="my-2" />
            <div className="space-y-4 py-6">
                <h2 className="text-xl font-semibold">Where you&apos;ll be</h2>
                <p>{listing.location.address}, {listing.location.city}, {listing.location.country}</p>
                <ListingMap
                    longLat={[listing.location.longitude, listing.location.latitude]}
                    address={listing.location.address}
                />
            </div>
            <Separator className="my-2" />
            <div className="space-y-4 py-6">
                <h2 className="text-xl font-semibold">Meet your host</h2>
                <ProfileCard user={listing.host} />
                {listing.host.optionalUserInfo && (
                    <div className="mt-8 space-y-4">
                        {listing.host.optionalUserInfo.languages && (
                            <div className="flex gap-2 items-center">
                                <Languages />
                                Speaks {listing.host.optionalUserInfo.languages.join(", ")}
                            </div>
                        )}
                        {listing.host.optionalUserInfo.location && (
                            <div className="flex gap-2 items-center">
                                <Globe />
                                Lives in {listing.host.optionalUserInfo.location}
                            </div>
                        )}
                        {listing.host.aboutMe && (
                            <p>{listing.host.aboutMe}</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}