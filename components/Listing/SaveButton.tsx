"use client";

import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { CreateWishlistDialog } from "../Wishlist/CreateWishlistDialog";
import { startTransition, useOptimistic, useState } from "react";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { Wishlist } from "@/types/Wishlist";
import { cn } from "@/lib/utils";
import { SaveToWishlistDialog } from "../Wishlist/SaveToWishlistDialog";
import { unsaveListing } from "@/app/actions/wishlist/unsaveListing";

interface SaveButtonProps {
    listingId: string;
    wishlists: Wishlist[] | null;
    iconOnly?: boolean;
    location: string;
}

export const SaveButton = ({ listingId, wishlists, iconOnly, location }: SaveButtonProps) => {
    const [createWishlistDialogOpen, setCreateWishlistDialogOpen] = useState(false);
    const [saveToWishlistDialogOpen, setSaveToWishlistDialogOpen] = useState(false);
    const { data: user } = useUser();
    const router = useRouter();

    const isSaved = wishlists?.some(
        wishlist => wishlist.listings.some(
            listing => listing.id === listingId
        )
    ) ?? false;

    const [optimisticSave, setOptimisticSave] = useOptimistic(isSaved);

    const handleSaveClick = async (event: React.MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();

        if (!user) {
            router.push("/login");
        }

        if (isSaved) {
            startTransition(async () => {
                setOptimisticSave(!isSaved);
                await unsaveListing(listingId);
            });

        } else if (!wishlists?.length) {
            setCreateWishlistDialogOpen(true);
        } else {
            setSaveToWishlistDialogOpen(true);
        }
    }

    return (
        <>
            {iconOnly ? (
                <button
                    type="button"
                    onClick={handleSaveClick}
                    className="absolute right-3 top-3 rounded-full p-1"
                    aria-label={optimisticSave ? "Unsave listing" : "Save listing"}
                >
                    <Heart
                        className={cn("size-6 text-white hover:cursor-pointer", optimisticSave && "fill-red-500")}
                        strokeWidth="1.5"
                        fill="black"
                        fillOpacity={optimisticSave ? 1 : 0.5}
                    />
                </button>
            ) : (
                <Button variant="ghost" onClick={handleSaveClick}>
                    <Heart className={cn(optimisticSave && "fill-red-500 text-red-500")} />
                    <span className="underline">{optimisticSave ? "Saved" : "Save"}</span>
                </Button>
            )}
            {user && (
                <>
                    <CreateWishlistDialog
                        listingId={listingId}
                        open={createWishlistDialogOpen}
                        onOpenChange={setCreateWishlistDialogOpen}
                        onSubmit={setOptimisticSave}
                        hasSaved={optimisticSave}
                        location={location}
                    />
                    <SaveToWishlistDialog
                        listingId={listingId}
                        open={saveToWishlistDialogOpen}
                        wishlists={wishlists ?? []}
                        onOpenChange={setSaveToWishlistDialogOpen}
                        onSubmit={setOptimisticSave}
                        hasSaved={optimisticSave}
                        onCreateNewWishlist={() => {
                            setSaveToWishlistDialogOpen(false);
                            setCreateWishlistDialogOpen(true);
                        }}
                    />
                </>
            )}
        </>
    );
}