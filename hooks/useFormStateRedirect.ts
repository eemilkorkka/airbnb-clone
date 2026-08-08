"use client";

import { toastError } from "@/lib/toast";
import { ListingMutationResponse } from "@/types/Listing";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useFormStateRedirect = (state: ListingMutationResponse) => {
    const router = useRouter();

    useEffect(() => {
        if (state?.success && state.redirectUrl) {
            router.push(state.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (state?.error) {
            toastError(state.error);
        }
    }, [state, router]);
}