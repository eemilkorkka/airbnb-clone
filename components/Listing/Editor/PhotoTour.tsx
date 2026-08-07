"use client";

import addPhotos from "@/app/actions/become-a-host/step2/addPhotos";
import uploadPhotos from "@/app/actions/become-a-host/step2/uploadPhotos";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import { PhotosGrid } from "@/components/CreateListing/Step2/Photos/PhotosGrid/PhotosGrid";
import { Button } from "@/components/ui/button";
import { useListingPhotos } from "@/hooks/useListingPhotos";
import { initialState } from "@/types/Listing";
import { ListingPhoto } from "@/types/Photo";
import { PlusIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useActionState } from "react";
import { SaveChanges } from "./SaveChanges";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";

export const PhotoTour = ({ photos }: { photos: ListingPhoto[] }) => {
    const params = useParams();
    const uploadPhotosAction = uploadPhotos.bind(null, params.id as string);

    const {
        existingPhotos,
        setExistingPhotos,
        newPhotos,
        setNewPhotos,
        handleUploadSuccess
    } = useListingPhotos(photos.filter((p): p is ListingPhoto => !!p));

    const [state, action, pending] = useActionState(uploadPhotosAction, {
        success: false,
        error: "",
        photoUrls: [],
    });

    const addPhotosAction = addPhotos.bind(null, params.id as string);
    const [addPhotosState, addPhotosActionTrigger, isAddingPhotos] = useActionState(addPhotosAction, initialState);

    return (
        <form action={addPhotosActionTrigger} className="relative">
            <div className="max-w-3xl mx-auto pb-40 px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="lg:hidden">
                            <ReturnBackButton />
                        </div>
                        <h1 className="font-semibold text-3xl">Photo tour</h1>
                    </div>
                    <AddPhotos
                        uploadState={state}
                        uploadPending={pending}
                        uploadAction={action}
                        newPhotos={newPhotos}
                        setNewPhotos={setNewPhotos}
                        onSuccess={() => handleUploadSuccess(state)}
                    >
                        <Button className="bg-muted-foreground/10 rounded-full size-10">
                            <PlusIcon color="black" className="size-5" />
                        </Button>
                    </AddPhotos>
                </div>
                <p className="mt-4 text-muted-foreground max-w-97">
                    Manage your listing&apos;s photos. Guests will only see your tour if every room has a photo.
                </p>
                <PhotosGrid
                    photos={existingPhotos}
                    setExistingPhotos={setExistingPhotos}
                />
            </div>
            <SaveChanges pending={isAddingPhotos} />
        </form>
    );
}