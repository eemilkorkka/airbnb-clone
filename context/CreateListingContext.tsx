'use client';

import { Listing } from '@/types/Listing';
import { ListingPhoto } from '@/types/Photo';
import React, { createContext, use, useContext, useState } from 'react';

type CreateListingContextType = {
    listing: Listing | null;
    existingPhotos: ListingPhoto[];
    newPhotos: File[];
    setExistingPhotos: React.Dispatch<React.SetStateAction<ListingPhoto[]>>;
    setNewPhotos: React.Dispatch<React.SetStateAction<File[]>>;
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
    photosPromise: Promise<(ListingPhoto | null)[]>
}) {
    const listing = use(listingPromise);
    const photos = use(photosPromise);
    const cover = photos.find(p => p?.isCover);
    const rest = photos.filter((p): p is ListingPhoto => !!p && !p.isCover);
    const [existingPhotos, setExistingPhotos] = useState<ListingPhoto[]>(cover ? [cover, ...rest] : rest);
    
    const [newPhotos, setNewPhotos] = useState<File[]>([]);
    const [bottomNavButtonsNode, setBottomNavButtonsNode] = useState<HTMLDivElement | null>(null);

    return (
        <CreateListingContext value={{ listing, existingPhotos, setExistingPhotos, newPhotos, setNewPhotos, bottomNavButtonsNode, setBottomNavButtonsNode }}>
            {children}
        </CreateListingContext>
    );
}