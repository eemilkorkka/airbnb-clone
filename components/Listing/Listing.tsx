import Image from "next/image";
import { Heart, Star } from 'lucide-react';
import Link from "next/link";
import { Listing as ListingType } from "@/types/Listing";

interface ListingProps {
    listing: ListingType;
    dates: string;
    rating: string;
}

export const Listing = ({ listing, dates, rating }: ListingProps) => {
    return (
        <Link href={`/rooms/${listing.id}`}>
            <div className="space-y-2">
                <div className="relative">
                    <Image
                        src={listing.photos.find(photo => photo.isCover)?.url ?? "/placeholder.png"}
                        width={230}
                        height={230}
                        alt="listing"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="rounded-3xl aspect-square object-cover"
                    />
                    <Heart
                        className="absolute right-3 top-3 size-6 text-white"
                        strokeWidth="1.5"
                        fill="black"
                        fillOpacity="0.5"
                    />
                </div>
                <div>
                    <div className="font-medium text-sm">{listing.title}</div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <span>{dates}</span>
                        <span>&middot;</span>
                        <span>Individual host</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <span>€ {listing.priceWeekday} total</span>
                        <span>&middot;</span>
                        <span className="flex items-center gap-1"><Star size="12" className="fill-zinc-500" /> {rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}