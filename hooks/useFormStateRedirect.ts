"use client";

import { toastError } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useFormStateRedirect = (state: any) => {
    const router = useRouter();

    useEffect(() => {
        if (state.success && state.redirectUrl) {
            router.push(state.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (state.error) {
            toastError(state.error);
        }
    }, [state]);
}