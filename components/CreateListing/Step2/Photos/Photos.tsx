"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import camera from "../../../../public/camera.avif";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import { PhotosGrid } from "./PhotosGrid";
import uploadPhotos from "@/app/actions/become-a-host/step2/uploadPhotos";
import { useParams, useRouter } from "next/navigation";
import { initialState } from "@/types/Listing";
import { useActionState, useEffect } from "react";
import addPhotos from "@/app/actions/become-a-host/step2/addPhotos";
import { toastError } from "@/lib/toast";
import { useCreateListing } from "@/context/CreateListingContext";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

export const Photos = () => {
    const { listing } = useCreateListing();
    const params = useParams();
    const router = useRouter();
    
    const uploadPhotosAction = uploadPhotos.bind(null, params.id as string);

    const [state, action, pending] = useActionState(uploadPhotosAction, {
        success: false,
        error: "",
        photoUrls: listing.photos.map(photo => photo.url) ?? [],
    });

    const addPhotosAction = addPhotos.bind(null, params.id as string);
    const [addPhotosState, addPhotosActionTrigger, addPhotosPending] = useActionState(addPhotosAction, initialState);

    useEffect(() => {
        if (addPhotosState.success && addPhotosState.redirectUrl) {
            router.push(addPhotosState.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (addPhotosState.error) {
            toastError(addPhotosState.error);
        }
    }, [addPhotosState]);

    return state.photoUrls.length === 0 ? (
        <>
            <div className="space-y-2">
                <h1 className="text-3xl font-semibold">Add some photos of your house</h1>
                <p className="text-muted-foreground text-lg">
                    You'll need 5 photos to get started. You can add more or make changes later.
                </p>
            </div>
            <Card className="border-2 border-dashed ring-0 justify-center h-140 mt-8 bg-muted-foreground/5">
                <CardContent className="flex flex-col justify-center items-center">
                    <Image src={camera} alt="Camera" width={200} height={200} />
                    <AddPhotos
                        uploadState={state}
                        uploadPending={pending}
                        uploadAction={action}
                    />
                </CardContent>
            </Card>
        </>
    ) : (
        <>
            <div className="flex justify-between">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold">Ta-da! How does this look?</h1>
                    <p className="text-muted-foreground text-lg">
                        Drag to reorder
                    </p>
                </div>
                <AddPhotos
                    uploadState={state}
                    uploadPending={pending}
                    uploadAction={action}
                >
                    <Button className="bg-muted-foreground/10 rounded-full size-10">
                        <PlusIcon color="black" className="size-5" />
                    </Button>
                </AddPhotos>
            </div>
            <form action={addPhotosActionTrigger} id="create-listing-form">
                <PhotosGrid uploadState={state} />
            </form>
        </>
    );
}