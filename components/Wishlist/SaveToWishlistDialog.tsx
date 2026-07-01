import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { WishlistCard } from "./WishlistCard";
import { Wishlist } from "@/types/Wishlist";
import { toastSuccess } from "@/lib/toast";
import { startTransition } from "react";
import { saveListing } from "@/app/actions/wishlist/saveListing";

interface SaveToWishlistDialogProps {
    listingId: string;
    open: boolean;
    wishlists: Wishlist[];
    onOpenChange: (open: boolean) => void;
    onSubmit: (hasSaved: boolean) => void;
    onCreateNewWishlist: () => void;
    hasSaved: boolean;
}

export const SaveToWishlistDialog = ({
    listingId,
    open,
    wishlists,
    onOpenChange,
    onSubmit,
    onCreateNewWishlist,
}: SaveToWishlistDialogProps) => {

    const handleWishlistClick = async (wishlistId: string) => {
        onSubmit(true);

        startTransition(async () => {
            try {
                await saveListing(wishlistId, listingId);
                toastSuccess(`Saved listing to ${wishlists.find(wishlist => wishlist.id === wishlistId)?.title}`);
            } catch (error) {
                console.error("Error saving listing to wishlist:", error);
                onSubmit(false);
            }
        });

        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="rounded-4xl gap-8 p-6 sm:max-w-xl"
                onClick={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
            >
                <DialogHeader className="items-center">
                    <DialogTitle>Save to wishlist</DialogTitle>
                </DialogHeader>
                <div>
                    {wishlists.map((wishlist) => (
                        <button type="button" key={wishlist.id} onClick={() => handleWishlistClick(wishlist.id)}>
                            <WishlistCard wishlist={wishlist} />
                        </button>
                    ))}
                </div>
                <DialogFooter className="bg-transparent">
                    <Button className="p-6 w-full text-base" onClick={onCreateNewWishlist}>
                        Create new wishlist
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog >
    );
}