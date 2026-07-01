import Image from "next/image";
import { Star } from 'lucide-react';
import Link from "next/link";
import { Listing as ListingType } from "@/types/Listing";
import { countryCodes, countryToCurrency } from "@/constants/regions";
import { getCurrencySymbol } from "@/lib/utils";
import { SaveButton } from "./SaveButton";
import { Wishlist } from "@/types/Wishlist";

interface ListingProps {
    listing: ListingType;
    rating: string;
    wishlists: Wishlist[] | null;
}

export const Listing = ({ listing, rating, wishlists }: ListingProps) => {
    const countryCode = countryCodes[listing.location.country];
    const currency = countryToCurrency[countryCode as keyof typeof countryToCurrency];
    const symbol = getCurrencySymbol(currency);
    
    return (
        <Link href={`/rooms/${listing.id}`}>
            <div className="space-y-2">
                <div className="relative">
                    <Image
                        src={listing.photos.find(photo => photo.isCover)?.url ?? ""}
                        width={230}
                        height={230}
                        alt="listing"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="rounded-3xl aspect-square object-cover"
                    />
                    <SaveButton
                        listingId={listing.id}
                        iconOnly={true}
                        wishlists={wishlists}
                        location={`${listing.location.city}, ${listing.location.country}`}
                    />
                </div>
                <div>
                    <div className="font-medium text-sm">{listing.title}</div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <span>{listing.beds} bed{listing.beds > 1 ? "s" : ""}</span>
                        <span>&middot;</span>
                        <span>Individual host</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <span>{symbol}{listing.priceWeekday} - {symbol}{listing.priceWeekend} / night</span>
                        <span>&middot;</span>
                        <span className="flex items-center gap-1"><Star size="12" className="fill-zinc-500" /> {rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}