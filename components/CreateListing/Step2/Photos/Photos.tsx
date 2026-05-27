"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import camera from "../../../../public/camera.avif";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import { PhotosGrid } from "./PhotosGrid";
import uploadPhotos from "@/app/actions/become-a-host/step2/uploadPhotos";
import { useParams } from "next/navigation";
import { initialState, uploadPhotosInitialState } from "@/types/Listing";
import { useActionState } from "react";
import addPhotos from "@/app/actions/become-a-host/step2/addPhotos";

export const Photos = () => {
    const params = useParams();
    const uploadPhotosAction = uploadPhotos.bind(null, params.id as string);
    const [state, action, pending] = useActionState(uploadPhotosAction, uploadPhotosInitialState);
    const addPhotosAction = addPhotos.bind(null, params.id as string);
    const [addPhotosState, addPhotosActionTrigger, addPhotosPending] = useActionState(addPhotosAction, initialState);
    
    return state.photoUrls.length === 0 ? (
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
    ) : (
        <>
            <PhotosGrid uploadState={state} />
            <form action={addPhotosActionTrigger} id="create-listing-form">
                <input type="hidden" name="photos" defaultValue={state?.photoUrls.join(",")} />
            </form>
        </>
    );
}