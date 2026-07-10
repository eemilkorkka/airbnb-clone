import { Wishlist } from "@/types/Wishlist";
import { Heart } from "lucide-react";
import Image from "next/image";

interface WishlistCardProps {
    wishlist: Wishlist;
}

export const WishlistCard = ({ wishlist }: WishlistCardProps) => {
    const coverPhoto = wishlist.listings[0]?.photos.find(photo => photo.isCover)?.url;

    return (
        <div className="space-y-4 hover:cursor-pointer w-full">
            {coverPhoto ? (
                <Image
                    src={coverPhoto}
                    width={230}
                    height={230}
                    alt="wishlist"
                    className="rounded-3xl aspect-square object-cover w-full h-auto"
                />
            ) : (
                <div className="flex justify-center items-center rounded-3xl aspect-square bg-foreground/20 w-full">
                    <Heart className="size-12" stroke="white" />
                </div>
            )}
            <div className="flex flex-col items-start">
                <p className="font-semibold">{wishlist.title}</p>
                <div className="text-muted-foreground">{wishlist.listings.length} Saved</div>
            </div>
        </div>
    );
}