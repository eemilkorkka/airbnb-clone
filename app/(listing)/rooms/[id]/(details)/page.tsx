import { getListingById } from "@/api/listings";
import { PhotoGrid } from "@/components/Listing/PhotoGrid/PhotoGrid";
import { Avatar } from "@/components/User/Avatar";
import { Button } from "@/components/ui/button";
import { Globe, Languages } from "lucide-react";
import { formatDistance } from 'date-fns';
import { ALL_AMENITIES } from "@/constants/amenities";
import { Separator } from "@/components/ui/separator";
import { ProfileCard } from "@/components/Profile/ProfileCard";
import { Metadata } from "next";
import { ShareButton } from "@/components/Listing/ShareButton";
import { getBookedDatesByListingId } from "@/api/reservations";
import { ListingReservationProvider } from "@/context/ListingReservationContext";
import { notFound } from "next/navigation";
import { SaveButtonWrapper } from "@/components/Listing/SaveButtonWrapper";
import { StickyListingHeader } from "@/components/Listing/StickyListingHeader";
import { ReservationCalendar } from "@/components/Reservation/ReservationCalendar/ReservationCalendar";
import { ReservationCard } from "@/components/Reservation/ReservationCard/ReservationCard";
import { MobileListingBottomBar } from "@/components/Reservation/MobileListingBottomBar";
import dynamic from "next/dynamic";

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

const MapComponent = dynamic(() => import("@/components/Listing/Map/ListingMap"));

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const [listing, bookedDates] = await Promise.all([getListingById(id), getBookedDatesByListingId(id)]);

    if (!listing) {
        notFound();
    }

    const structureType = listing.structure === "Apartment" ? "rental unit" : listing.structure.toLowerCase();

    return (
        <>
            <div className="hidden md:flex justify-between items-center">
                <h1 className="text-2xl font-semibold">{listing.title}</h1>
                <div>
                    <ShareButton />
                    <SaveButtonWrapper
                        listingId={listing.id}
                        location={`${listing.location.city}, ${listing.location.country}`}
                    />
                </div>
            </div>
            <StickyListingHeader>
                <PhotoGrid photos={listing.photos} />
            </StickyListingHeader>
            <ListingReservationProvider listing={listing} bookedDates={bookedDates}>
                <div className="relative z-50 flex px-6 md:z-0 md:px-0 -mt-20 md:mt-0 bg-background rounded-t-3xl md:rounded-none md:bg-transparent">
                    <div className="md:flex-2">
                        <div className="divide-y">
                            <div className="flex flex-col items-center md:items-start py-6 md:pt-0">
                                <h1 className="md:hidden text-2xl font-semibold">{listing.title}</h1>
                                <div className="flex flex-col items-center mt-2 md:items-start">
                                    <h2 className="text-sm text-muted-foreground md:text-xl md:text-foreground md:font-semibold">Entire {structureType} in {listing.location.city}, {listing.location.country}</h2>
                                    <p className="text-sm md:text-base text-muted-foreground md:text-foreground">
                                        {listing.guests} guest{listing.guests === 1 ? "" : "s"} · {listing.beds} bed{listing.beds === 1 ? "" : "s"} · {listing.bathrooms} bathroom{listing.bathrooms === 1 ? "" : "s"}
                                    </p>
                                </div>
                            </div>
                            <div className="py-6 flex gap-6 items-center">
                                <Avatar href={`/users/${listing.host.id}`} user={listing.host} size="lg" />
                                <div className="font-semibold">
                                    Hosted by {listing.host.firstName}
                                    <p className="font-normal text-sm text-muted-foreground">
                                        {formatDistance(new Date(), listing.host.createdAt)} hosting
                                    </p>
                                </div>
                            </div>
                            <p id="amenities-section" className="py-6 whitespace-pre-line">{listing.description}</p>
                            <div className="py-6 space-y-4">
                                <h2 className="text-xl font-semibold">What this place offers</h2>
                                <div className="grid lg:grid-cols-2">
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
                    <div className="flex-1 hidden md:inline ml-25 mt-4">
                        <ReservationCard />
                    </div>
                    <MobileListingBottomBar />
                </div>
            </ListingReservationProvider>
            <div className="px-6 md:px-0">
                <Separator className="my-2" />
            </div>
            <div id="location-section" className="space-y-4 px-6 md:px-0">
                <h2 className="text-xl font-semibold">Where you&apos;ll be</h2>
                <p>{listing.location.address}, {listing.location.city}, {listing.location.country}</p>
                <MapComponent
                    longLat={[listing.location.longitude, listing.location.latitude]}
                    address={listing.location.address}
                    className="h-80 md:h-120"
                />
            </div>
            <div className="px-6 md:px-0">
                <Separator className="my-2" />
            </div>
            <div className="space-y-4 px-6 md:px-0 pb-8">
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
        </>
    );
}