import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MediaUpload } from "@/components/ui/custom/MediaUpload";
import { Spinner } from "@/components/ui/spinner";
import { toastError } from "@/lib/toast";
import { ListingMutationResponse } from "@/types/Listing";
import { useCreateListing } from "@/context/CreateListingContext";

interface AddPhotosProps {
    uploadState?: ListingMutationResponse;
    uploadPending?: boolean;
    children?: React.ReactElement;
    uploadAction: (formData: FormData) => void;
}

export const AddPhotos = ({ uploadState, uploadPending, children, uploadAction }: AddPhotosProps) => {
    const { setExistingPhotos } = useCreateListing();
    const [dialogOpen, setDialogOpen] = useState(uploadState?.success ? !uploadState.success : false);
    const { newPhotos } = useCreateListing();
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (uploadState?.success && uploadState.photoUrls) {
            setExistingPhotos((prev) => {
                const newUrls = uploadState.photoUrls!.filter(
                    (url) => !prev.some((p) => p.url === url)
                );

                if (newUrls.length === 0) return prev;

                return [
                    ...prev,
                    ...newUrls.map((url) => ({
                        url,
                        name: url.split("/").pop() ?? "",
                        isCover: false,
                    })),
                ];
            });
        }

        if (uploadState?.error) {
            toastError(uploadState.error ?? "An error occurred while uploading photos. Please try again later.");
        }
    }, [uploadState, setExistingPhotos]);

    return (
        <div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger render={
                    children ? children : (
                        <Button variant="secondary" className="p-5 bg-muted-foreground/5">Add photos</Button>
                    )
                }>
                </DialogTrigger>
                <DialogContent showCloseButton={false} className="sm:max-w-lg rounded-3xl ring-0 overflow-hidden p-0">
                    <form action={uploadAction} className="overflow-y-auto overflow-x-hidden h-full max-h-[90vh] p-4">
                        <DialogHeader className="flex flex-row justify-between items-center">
                            <Plus className="size-5 hover:cursor-pointer" onClick={() => inputRef.current?.click()} />
                            <div className="space-y-1">
                                <DialogTitle>Upload photos</DialogTitle>
                                <p className="text-muted-foreground text-xs text-center">
                                    {newPhotos.length > 0 ? `${newPhotos.length} photo(s) selected` : "No items selected"}
                                </p>
                            </div>
                            <X className="size-5 hover:cursor-pointer" onClick={() => setDialogOpen(false)} />
                        </DialogHeader>
                        <MediaUpload
                            inputRef={inputRef}
                        />
                        <DialogFooter className="flex items-center !justify-between bg-transparent border-none">
                            <Button variant="secondary" className="p-5" onClick={() => setDialogOpen(false)}>
                                Done
                            </Button>
                            <Button type="submit" disabled={newPhotos.length === 0 || uploadPending} className="p-5">
                                {uploadPending ? (
                                    <Spinner />
                                ) : (
                                    "Upload"
                                )}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}