"use client";

import uploadPhotos from "@/app/actions/become-a-host/step2/uploadPhotos";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import { PhotosGrid } from "@/components/CreateListing/Step2/Photos/PhotosGrid/PhotosGrid";
import { Button } from "@/components/ui/button";
import { ListingPhoto } from "@/types/Photo";
import { PlusIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";

export const PhotoTour = ({ photos }: { photos: ListingPhoto[] }) => {
    const params = useParams();
    const uploadPhotosAction = uploadPhotos.bind(null, params.id as string);
    const [existingPhotos, setExistingPhotos] = useState(photos);
    const [newPhotos, setNewPhotos] = useState<File[]>([]);

    const [state, action, pending] = useActionState(uploadPhotosAction, {
        success: false,
        error: "",
        photoUrls: [],
    });

    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="font-semibold text-3xl">Photo tour</h1>
                <AddPhotos
                    key={state.photoUrls?.join()}
                    uploadState={state}
                    uploadPending={pending}
                    uploadAction={action}
                    newPhotos={newPhotos}
                    setNewPhotos={setNewPhotos}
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
        </>
    )
}