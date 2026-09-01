"use client";

import addPhotos from "@/app/actions/become-a-host/step2/addPhotos";
import uploadPhotos from "@/app/actions/become-a-host/step2/uploadPhotos";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import { PhotosGrid } from "@/components/CreateListing/Step2/Photos/PhotosGrid/PhotosGrid";
import { Button } from "@/components/ui/button";
import { useListingPhotos } from "@/hooks/useListingPhotos";
import { initialState, uploadPhotosInitialState } from "@/types/Listing";
import { ListingPhoto } from "@/types/Photo";
import { PlusIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useActionState, useEffect } from "react";
import { SaveChanges } from "../SaveChanges";
import { PageHeader } from "../PageHeader";
import { toastError } from "@/lib/toast";

export const PhotoTour = ({ photos }: { photos: ListingPhoto[] }) => {
	const params = useParams();
	const uploadPhotosAction = uploadPhotos.bind(null, params.id as string);

	const {
		existingPhotos,
		setExistingPhotos,
		newPhotos,
		setNewPhotos,
		handleUploadSuccess,
	} = useListingPhotos(photos.filter((p): p is ListingPhoto => !!p));

	const [state, action, pending] = useActionState(
		uploadPhotosAction,
		uploadPhotosInitialState,
	);

	const addPhotosAction = addPhotos.bind(null, params.id as string);
	const [addPhotosState, addPhotosActionTrigger, isAddingPhotos] =
		useActionState(addPhotosAction, initialState);

	useEffect(() => {
		if (state?.error) {
			toastError(state.error);
		}
	}, [state]);

	useEffect(() => {
		if (addPhotosState?.error) {
			toastError(addPhotosState.error);
		}
	}, [addPhotosState]);

	return (
		<form action={addPhotosActionTrigger} className="relative">
			<div className="max-w-3xl mx-auto pb-8 sm:pb-30 px-4 sm:px-8">
				<div className="flex items-center justify-between">
					<PageHeader
						title="Photo tour"
						listingId={params.id as string}
					/>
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
					Manage your listing&apos;s photos. Guests will only see your
					tour if every room has a photo.
				</p>
				<PhotosGrid
					photos={existingPhotos}
					setExistingPhotos={setExistingPhotos}
				/>
			</div>
			<SaveChanges pending={isAddingPhotos} />
		</form>
	);
};
