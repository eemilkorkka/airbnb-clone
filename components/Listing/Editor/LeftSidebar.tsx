import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton"
import { NavCard } from "./NavCard"
import { getListingById } from "@/api/listings";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export const LeftSidebar = async ({ id }: { id: string }) => {
    const listing = await getListingById(id);

    return (
        <aside className="ml-20 border-r 2xl:w-140 shrink-0">
            <nav className="py-9 space-y-12">
                <div className="flex items-center gap-8">
                    <ReturnBackButton href="/hosting/listings" />
                    <span className="text-3xl font-semibold text-nowrap w-full pr-18">Listing editor</span>
                </div>
                <div className="flex flex-col gap-4 px-18">
                    <NavCard
                        href="/photo-tour"
                        title="Photo tour"
                        text={`${listing.beds} bedroom${listing.beds > 1 ? "s" : ""} · ${listing.bathrooms} bathroom${listing.bathrooms > 1 ? "s" : ""}`}
                    >
                        <div className="relative flex justify-center mt-6 mb-2">
                            <Image
                                src={listing.photos[0].url}
                                height={150}
                                width={150}
                                alt="Listing photo"
                                className="rounded-2xl object-cover z-30"
                            />
                            <Image
                                src={listing.photos[1].url}
                                height={120}
                                width={120}
                                alt="Listing photo"
                                className="absolute left-8 top-4 -rotate-5 rounded-2xl object-cover"
                            />
                            <Image
                                src={listing.photos[2].url}
                                height={120}
                                width={120}
                                alt="Listing photo"
                                className="absolute right-8 top-4 rotate-5 rounded-2xl object-cover"
                            />
                            <Badge variant="secondary" className="absolute top-3 left-30 text-muted-foreground p-3.5 z-30">
                                {listing.photos.length} photos
                            </Badge>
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
                </div>
            </nav>
        </aside>
    )
}