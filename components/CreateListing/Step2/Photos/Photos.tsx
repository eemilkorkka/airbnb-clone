"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import camera from "../../../../public/airbnb/camera.avif";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import uploadPhotos from "@/app/actions/become-a-host/step2/uploadPhotos";
import { useParams } from "next/navigation";
import { initialState } from "@/types/Listing";
import { useActionState } from "react";
import addPhotos from "@/app/actions/become-a-host/step2/addPhotos";
import { useCreateListing } from "@/context/CreateListingContext";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { NextStepButton } from "../../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";
import { PhotosGrid } from "./PhotosGrid/PhotosGrid";

export const Photos = () => {
    const {
        existingPhotos,
        setExistingPhotos,
        newPhotos,
        setNewPhotos
    } = useCreateListing();

    const params = useParams();

    const uploadPhotosAction = uploadPhotos.bind(null, params.id as string);

    const [state, action, pending] = useActionState(uploadPhotosAction, {
        success: false,
        error: "",
        photoUrls: [],
    });

    const addPhotosAction = addPhotos.bind(null, params.id as string);
    const [addPhotosState, addPhotosActionTrigger, isAddingPhotos] = useActionState(addPhotosAction, initialState);
    useFormStateRedirect(addPhotosState);

    const handleUploadSuccess = () => {
        setExistingPhotos((prev) => {
            const newUrls = state.photoUrls!.filter(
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

    return existingPhotos.length === 0 ? (
        <>
            <div className="space-y-2">
                <h1 className="text-3xl font-semibold">Add some photos of your house</h1>
                <p className="text-muted-foreground text-lg">
                    You&apos;ll need 5 photos to get started. You can add more or make changes later.
                </p>
            </div>
            <Card className="border-2 border-dashed ring-0 justify-center h-140 mt-8 bg-muted-foreground/5">
                <CardContent className="flex flex-col justify-center items-center">
                    <Image src={camera} alt="Camera" width={200} height={200} />
                    <AddPhotos
                        uploadState={state}
                        uploadPending={pending}
                        newPhotos={newPhotos}
                        setNewPhotos={setNewPhotos}
                        uploadAction={action}
                    />
                </CardContent>
            </Card>
            <NextStepButton disabled={true} />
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
                    key={state.photoUrls?.join()}
                    uploadState={state}
                    uploadPending={pending}
                    uploadAction={action}
                    newPhotos={newPhotos}
                    setNewPhotos={setNewPhotos}
                    onSuccess={handleUploadSuccess}
                >
                    <Button className="bg-muted-foreground/10 rounded-full size-10">
                        <PlusIcon color="black" className="size-5" />
                    </Button>
                </AddPhotos>
            </div>
            <form action={addPhotosActionTrigger} id={CREATE_LISTING_FORM_ID}>
                <PhotosGrid
                    key={existingPhotos.map(p => p.url).join()}
                    photos={existingPhotos}
                    setExistingPhotos={setExistingPhotos}
                />
                <NextStepButton disabled={existingPhotos.length < 5} pending={isAddingPhotos} />
            </form>
        </>
    );
}