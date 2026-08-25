"use client";

import { Wishlist } from "@/types/Wishlist";
import { createContext, useContext, useOptimistic } from "react";

interface SavedListingsContextType {
	savedListingIds: Set<string>;
	wishlists: Wishlist[] | undefined;
	children: React.ReactNode;
	optimisticSave: (listingId: string) => void;
	optimisticUnsave: (listingId: string) => void;
}

const optimisticSavedListingsReducer = (
	state: Set<string>,
	action: { type: "save" | "unsave"; listingId: string },
) => {
	const next = new Set(state);

	if (action.type === "save") {
		next.add(action.listingId);
	} else {
		next.delete(action.listingId);
	}

	return next;
};

const SavedListingsContext = createContext<
	SavedListingsContextType | undefined
>(undefined);

export const useSavedListings = () => {
	const context = useContext(SavedListingsContext);

	if (!context) {
		throw new Error(
			"useSavedListings must be used within a SavedListingsProvider",
		);
	}

	return context;
};

interface SavedListingsProviderProps {
	savedListingIds: Set<string>;
	wishlists: Wishlist[] | undefined;
	children: React.ReactNode;
}

export const SavedListingsProvider = ({
	savedListingIds,
	wishlists,
	children,
}: SavedListingsProviderProps) => {
	const [optimisticSavedIds, dispatch] = useOptimistic(
		savedListingIds,
		optimisticSavedListingsReducer,
	);

	const optimisticSave = (listingId: string) => {
		dispatch({ type: "save", listingId });
	};

	const optimisticUnsave = (listingId: string) => {
		dispatch({ type: "unsave", listingId });
	};

	return (
		<SavedListingsContext.Provider
			value={{
				savedListingIds: optimisticSavedIds,
				wishlists,
				children,
				optimisticSave,
				optimisticUnsave,
			}}
		>
			{children}
		</SavedListingsContext.Provider>
	);
};
