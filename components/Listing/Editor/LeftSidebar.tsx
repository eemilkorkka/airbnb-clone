import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton"
import { NavCard } from "./NavCard"
import { getListingById } from "@/api/listings";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { getCurrencySymbol } from "@/lib/utils";
import { ALL_AMENITIES } from "@/constants/amenities";
import ListingMap from "../Map/ListingMap";

export const LeftSidebar = async ({ id }: { id: string }) => {
    const listing = await getListingById(id);
    const currency = getCurrencySymbol(listing.location.country);

    return (
        <aside className="ml-0 lg:ml-8 2xl:ml-20 lg:w-120 2xl:w-140 shrink-0 border-r h-full overflow-hidden">
            <nav className="pt-9 space-y-12 h-full flex flex-col">
                <div className="hidden lg:flex items-center gap-8">
                    <ReturnBackButton href="/hosting/listings" />
                    <span className="text-3xl font-semibold text-nowrap w-full pr-18">Listing editor</span>
                </div>
                <div className="flex flex-col gap-4 px-18 pb-9 flex-1 overflow-y-auto">
                    <NavCard
                        href="/photo-tour"
                        title="Photo tour"
                        text={`${listing.beds} bedroom${listing.beds > 1 ? "s" : ""} · ${listing.bathrooms} bathroom${listing.bathrooms > 1 ? "s" : ""}`}
                    >
                        <div className="relative flex justify-center mx-auto mt-6 mb-2 max-w-90">
                            <div className="relative z-30">
                                <Image
                                    src={listing.photos[0].url}
                                    height={150}
                                    width={150}
                                    alt="Listing photo"
                                    className="rounded-2xl object-cover max-h-37.5 max-w-37.5 w-full h-full"
                                />
                                <Badge variant="secondary" className="absolute top-3 left-3 text-muted-foreground p-3.5 z-30">
                                    {listing.photos.length} photos
                                </Badge>
                            </div>
                            <Image
                                src={listing.photos[1].url}
                                height={120}
                                width={120}
                                alt="Listing photo"
                                className="absolute left-8 top-4 -rotate-5 rounded-2xl object-cover max-h-30 max-w-30 w-full h-full"
                            />
                            <Image
                                src={listing.photos[2].url}
                                height={120}
                                width={120}
                                alt="Listing photo"
                                className="absolute right-8 top-4 rotate-5 rounded-2xl object-cover max-h-30 max-w-30 w-full h-full"
                            />
                        </div>
                    </NavCard>

                    <NavCard
                        href="/title"
                        title="Title"
                        text={listing.title}
                        textClassName="text-2xl text-zinc-500 font-semibold"
                    />

                    <NavCard
                        href="/property-type"
                        title="Property type"
                        text={`${listing.privacyType} · ${listing.structure}`}
                    />

                    <NavCard
                        href="/pricing"
                        title="Pricing"
                        text={`${currency}${listing.priceWeekday} - ${currency}${listing.priceWeekend} per night`}
                    />

                    <NavCard
                        href="/guests"
                        title="Number of guests"
                        text={`${listing.guests} guest${listing.guests > 1 ? "s" : ""}`}
                    />

                    <NavCard
                        href="/description"
                        title="Description"
                        text={listing.description}
                        textClassName="h-25 line-clamp-4"
                    />

                    <NavCard
                        href="/amenities"
                        title="Amenities"
                    >
                        <div className="flex flex-col gap-3 mt-3">
                            {listing.amenities.slice(0, 3).map((amenity) => (
                                <div key={amenity} className="flex items-center gap-2">
                                    {ALL_AMENITIES.find(a => a.title === amenity)?.icon}
                                    <span className="ml-2 text-base">{amenity}</span>
                                </div>
                            ))}
                            <p className="text-base text-muted-foreground">
                                + {listing.amenities.length - 3} more
                            </p>
                        </div>
                    </NavCard>

                    <NavCard
                        href="/location"
                        title="Location"
                    >
                        <div className="mt-6 space-y-4">
                            <ListingMap
                                longLat={[listing.location.longitude, listing.location.latitude]}
                                address={`${listing.location.address}, ${listing.location.city}, ${listing.location.country}`}
                                showMapControls={false}
                                className="max-h-40"
                            />
                            <p className="text-base text-muted-foreground">
                                {listing.location.address}, {listing.location.city}, {listing.location.country}
                            </p>
                        </div>
                    </NavCard>
                </div>
            </nav>
        </aside>
    );
}