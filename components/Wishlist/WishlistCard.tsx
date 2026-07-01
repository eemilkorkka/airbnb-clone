import { Wishlist } from "@/types/Wishlist";
import { Heart } from "lucide-react";
import Image from "next/image";

export const WishlistCard = ({ wishlist }: { wishlist: Wishlist }) => {
    const coverPhoto = wishlist.listings[0]?.photos.find(photo => photo.isCover)?.url;

    return (
        <div className="space-y-4 hover:cursor-pointer">
            {coverPhoto ? (
                <Image
                    src={wishlist.listings[0].photos.find(photo => photo.isCover)?.url ?? ""}
                    width={230}
                    height={230}
                    alt="wishlist"
                    className="rounded-3xl aspect-square object-cover"
                />
            ) : (
                <div className="flex justify-center items-center rounded-3xl aspect-square bg-foreground/20">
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