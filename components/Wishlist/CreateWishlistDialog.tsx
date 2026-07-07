import { Input } from "../ui/custom/Input";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { startTransition, useState } from "react";
import { createWishlistAction } from "@/app/actions/wishlist/createWishlist";
import { toastSuccess } from "@/lib/toast";

interface CreateWishlistDialogProps {
    listingId: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (hasSaved: boolean) => void;
    hasSaved: boolean;
    location?: string;
}

export const CreateWishlistDialog = ({ listingId, open, onOpenChange, onSubmit, hasSaved, location }: CreateWishlistDialogProps) => {
    const [name, setName] = useState(location ?? "Wishlist #1");

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        startTransition(async () => {
            onSubmit(!hasSaved)
            await createWishlistAction(name, listingId);
            toastSuccess(`Saved listing to ${name}`);
        });

        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="rounded-4xl p-6 gap-8 sm:max-w-lg"
                onClick={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
            >
                <DialogHeader className="items-center">
                    <DialogTitle>Create wishlist</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <Input
                        type="text"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={50}
                        label="Name"
                    />
                    <DialogFooter className="mt-4 !justify-between bg-transparent">
                        <Button type="button" variant="ghost" className="p-5" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" className="p-5">Create</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}