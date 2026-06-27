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
import { ReservationCalendar } from "@/components/Listing/ReservationCalendar/ReservationCalendar";
import { ShareButton } from "@/components/Listing/ShareButton";
import { getBookedDatesByListingId } from "@/api/reservations";
import { ListingReservationProvider } from "@/context/ListingReservationContext";

export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;

    const listing = await getListingById(id);

    return {
        title: listing?.title,
        description: listing?.description,
    }
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const listing = getListingById(id);
    const bookedDates = getBookedDatesByListingId(id);
    const [listingData, bookedDatesData] = await Promise.all([listing, bookedDates]);

    if (!listingData) {
        return (
            <div>not found</div>
        );
    }

    return (
        <ListingReservationProvider bookedDates={bookedDatesData}>
            <div className="space-y-6 max-w-6xl w-full mx-auto">
                <div className="hidden md:flex justify-between items-center">
                    <h1 className="text-2xl font-semibold">{listingData.title}</h1>
                    <div>
                        <ShareButton />
                        <Button variant="ghost">
                            <Heart />
                            <span className="underline">Save</span>
                        </Button>
                    </div>
                </div>
                <PhotoGrid photos={listingData.photos} />
                <div className="flex">
                    <div className="flex-2">
                        <div className="divide-y">
                            <div className="py-6">
                                <h2 className="text-xl font-semibold">Entire rental unit in {listingData.location.city}, {listingData.location.country}</h2>
                                <p>{listingData.guests} guests · {listingData.beds} beds · {listingData.bathrooms} bathrooms</p>
                            </div>
                            <div className="py-6 flex gap-6 items-center">
                                <Avatar href={`/users/${listingData.host.id}`} user={listingData.host} size="lg" />
                                <div className="font-semibold">
                                    Hosted by {listingData.host.firstName}
                                    <div className="font-normal text-sm text-muted-foreground">
                                        {formatDistance(new Date(), listingData.host.createdAt)} hosting
                                    </div>
                                </div>
                            </div>
                            <p className="py-6 whitespace-pre-line">{listingData.description}</p>
                            <div className="py-6 space-y-4">
                                <h2 className="text-xl font-semibold">What this place offers</h2>
                                <div className="grid grid-cols-2">
                                    {listingData.amenities.slice(0, 10).map((amenity) => (
                                        <div key={amenity} className="flex gap-4 w-1/2 py-2 whitespace-nowrap">
                                            <div>{ALL_AMENITIES.find(a => a.title === amenity)?.icon}</div>
                                            {amenity}
                                        </div>
                                    ))}
                                    {listingData.amenities.length > 10 && (
                                        <Button variant="secondary" className="mt-4 w-fit p-5">Show all {listingData.amenities.length} amenities</Button>
                                    )}
                                </div>
                            </div>
                            <div className="py-6 space-y-4">
                                <ReservationCalendar />
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 ml-25 mt-6">
                        <ReservationCard listing={listingData} />
                    </div>
                </div>
                <Separator className="my-2" />
                <div className="space-y-4 py-6">
                    <h2 className="text-xl font-semibold">Where you&apos;ll be</h2>
                    <p>{listingData.location.address}, {listingData.location.city}, {listingData.location.country}</p>
                    <ListingMap
                        longLat={[listingData.location.longitude, listingData.location.latitude]}
                        address={listingData.location.address}
                    />
                </div>
                <Separator className="my-2" />
                <div className="space-y-4 py-6">
                    <h2 className="text-xl font-semibold">Meet your host</h2>
                    <ProfileCard user={listingData.host} />
                    {listingData.host.optionalUserInfo && (
                        <div className="mt-8 space-y-4">
                            {listingData.host.optionalUserInfo.languages && (
                                <div className="flex gap-2 items-center">
                                    <Languages />
                                    Speaks {listingData.host.optionalUserInfo.languages.join(", ")}
                                </div>
                            )}
                            {listingData.host.optionalUserInfo.location && (
                                <div className="flex gap-2 items-center">
                                    <Globe />
                                    Lives in {listingData.host.optionalUserInfo.location}
                                </div>
                            )}
                            {listingData.host.aboutMe && (
                                <p>{listingData.host.aboutMe}</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </ListingReservationProvider>
    );
}