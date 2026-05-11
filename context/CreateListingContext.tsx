"use client";

import { createContext, useContext, useState } from "react";

type CreateListingContextType = {
    structure: string;
    privacyType: string;
    setStructure: (structure: string) => void;
    setPrivacyType: (placeType: string) => void;
}

export const CreateListingContext = createContext<undefined | CreateListingContextType>(undefined);

export function useCreateListing() {
    const context = useContext(CreateListingContext);
    
    if (!context) {
        throw new Error("useCreateListing must be used within a CreateListingProvider");
    }

    return context;
}

export default function CreateListingProvider({ children }: { children: React.ReactNode }) {
    const [structure, setStructure] = useState("House");
    const [privacyType, setPrivacyType] = useState("An entire place");

    return (
        <CreateListingContext.Provider value={{ structure, setStructure, privacyType, setPrivacyType }}>
            {children}
        </CreateListingContext.Provider>
    );
}