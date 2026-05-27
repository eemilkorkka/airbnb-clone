'use client'

import { Listing } from '@/types/Listing'
import React, { createContext, useContext } from 'react'

type CreateListingContextType = {
    listingPromise: Promise<Listing>;
    selectedPhotos: File[];
    setSelectedPhotos: React.Dispatch<React.SetStateAction<File[]>>;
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
}: {
    children: React.ReactNode
    listingPromise: Promise<Listing>
}) {
    const [selectedPhotos, setSelectedPhotos] = React.useState<File[]>([]);

    return (
        <CreateListingContext value={{ listingPromise, selectedPhotos, setSelectedPhotos }}>
            {children}
        </CreateListingContext>
    );
}