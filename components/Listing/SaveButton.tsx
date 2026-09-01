"use client";

import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { CreateWishlistDialog } from "../Wishlist/CreateWishlistDialog";
import { startTransition, useState } from "react";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { SaveToWishlistDialog } from "../Wishlist/SaveToWishlistDialog";
import { unsaveListing } from "@/app/actions/wishlist/unsaveListing";
import { useSavedListings } from "@/context/SavedListingsContext";

interface IconProps {
	fill?: string | undefined;
	className?: string | undefined;
}

interface SaveButtonProps {
	listingId: string;
	iconOnly?: boolean;
	location?: string;
	iconProps?: IconProps;
}

export const SaveButton = ({
	listingId,
	iconOnly,
	location,
	iconProps,
}: SaveButtonProps) => {
	const [createWishlistDialogOpen, setCreateWishlistDialogOpen] =
		useState(false);
	const [saveToWishlistDialogOpen, setSaveToWishlistDialogOpen] =
		useState(false);

	const { data: user } = useUser();
	const router = useRouter();
	const { savedListingIds, wishlists, optimisticSave, optimisticUnsave } =
		useSavedListings();

	const isSaved = savedListingIds?.has(listingId);

	const handleSaveClick = async (event: React.MouseEvent) => {
		event.preventDefault();
		event.stopPropagation();

		if (!user) {
			router.push("/login");
		}

		if (isSaved) {
			startTransition(async () => {
				optimisticUnsave(listingId);
				await unsaveListing(listingId);
			});
		} else if (!savedListingIds?.size) {
			setCreateWishlistDialogOpen(true);
		} else {
			setSaveToWishlistDialogOpen(true);
		}
	};

	return (
		<>
			{iconOnly ? (
				<button
					className={cn(
						"absolute right-3 top-3 text-white hover:cursor-pointer flex justify-center items-center p-1",
						iconProps?.className,
					)}
					onClick={handleSaveClick}
				>
					<Heart
						className={cn(isSaved && "fill-red-500")}
						strokeWidth="1.5"
						fill={iconProps?.fill}
						fillOpacity={isSaved ? 1 : 0.5}
						onClick={handleSaveClick}
					/>
				</button>
			) : (
				<Button variant="ghost" onClick={handleSaveClick}>
					<Heart
						className={cn(isSaved && "fill-red-500 text-red-500")}
					/>
					<span className="underline">
						{isSaved ? "Saved" : "Save"}
					</span>
				</Button>
			)}
			{user && (
				<>
					<CreateWishlistDialog
						listingId={listingId}
						open={createWishlistDialogOpen}
						onOpenChange={setCreateWishlistDialogOpen}
						onSubmit={optimisticSave}
						location={location}
					/>
					<SaveToWishlistDialog
						listingId={listingId}
						open={saveToWishlistDialogOpen}
						wishlists={wishlists ?? []}
						onOpenChange={setSaveToWishlistDialogOpen}
						onSubmit={optimisticSave}
						onCreateNewWishlist={() => {
							setSaveToWishlistDialogOpen(false);
							setCreateWishlistDialogOpen(true);
						}}
					/>
				</>
			)}
		</>
	);
};
