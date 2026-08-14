import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import removeAmenity from "@/app/actions/listing/editor/removeAmenity";
import { Spinner } from "@/components/ui/spinner";
import { toastError } from "@/lib/toast";
import { CircleMinus } from "lucide-react";
import { useParams } from "next/navigation";
import { useState, useTransition } from "react";

interface RemoveAmenityProps {
	amenity: string;
	icon: React.ReactNode;
	amenities: string[];
	onRemove: (amenity: string) => void;
}

export const RemoveAmenity = ({
	amenity,
	icon,
	amenities,
	onRemove,
}: RemoveAmenityProps) => {
	const [open, setOpen] = useState(false);
	const params = useParams();
	const index = amenities.indexOf(amenity);
	const removeAmenityAction = removeAmenity.bind(null, params.id as string);
	const [isPending, startTransition] = useTransition();

	const handleRemove = (amenity: string) => {
		if (index === -1) {
			// Amenity exists in state only, not in database. Remove it from state.
			onRemove(amenity);
		} else {
			startTransition(async () => {
				const result = await removeAmenityAction(undefined, index);

				if (result?.success) {
					setOpen(false);
				}

				if (result?.error) {
					toastError(result.error);
				}
			});
		}
	};

	return (
		<AlertDialog open={open} onOpenChange={setOpen}>
			<AlertDialogTrigger>
				<CircleMinus className="size-7 hover:cursor-pointer" />
			</AlertDialogTrigger>
			<AlertDialogContent className="ring-0 pb-4 pt-14 min-w-lg rounded-4xl">
				<AlertDialogTitle className="text-xl text-center mb-6">
					<div className="flex justify-center mb-4">{icon}</div>
					This amenity will be removed from your listing: {amenity}
				</AlertDialogTitle>
				<AlertDialogAction
					disabled={isPending}
					onClick={() => handleRemove(amenity)}
					className="py-5.5"
				>
					{isPending ? <Spinner /> : "Remove"}
				</AlertDialogAction>
				<AlertDialogCancel variant="ghost" className="py-5.5">
					Cancel
				</AlertDialogCancel>
			</AlertDialogContent>
		</AlertDialog>
	);
};
