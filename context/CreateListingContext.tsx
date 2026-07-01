'use client';

import { Listing } from '@/types/Listing';
import React, { createContext, use, useContext, useState } from 'react';

type CreateListingContextType = {
    listing: Listing | null;
    selectedPhotos: File[];
    setSelectedPhotos: React.Dispatch<React.SetStateAction<File[]>>;
    bottomNavButtonsNode: HTMLDivElement | null;
    setBottomNavButtonsNode?: (node: HTMLDivElement | null) => void;
}

export const CreateListingContext = createContext<CreateListingContextType | null>(null)

export function useCreateListing() {
    const context = useContext(CreateListingContext);
    if (!context) {
        throw new Error("useCreateListing must be used within a CreateListingProvider");
    }
    return context;
}

export default function CreateListingProvider({
    children,
    listingPromise,
    photosPromise
}: {
    children: React.ReactNode
    listingPromise: Promise<Listing | null>
    photosPromise: Promise<File[]>
}) {
    const listing = use(listingPromise);
    const photos = use(photosPromise);
    const [selectedPhotos, setSelectedPhotos] = useState<File[]>(photos);
    const [bottomNavButtonsNode, setBottomNavButtonsNode] = useState<HTMLDivElement | null>(null);

    return (
        <CreateListingContext value={{ listing, selectedPhotos, setSelectedPhotos, bottomNavButtonsNode, setBottomNavButtonsNode }}>
            {children}
        </CreateListingContext>
    );
}