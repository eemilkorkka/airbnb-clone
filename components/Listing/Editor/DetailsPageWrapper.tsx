"use client";

import { useWindowSize } from "@uidotdev/usehooks";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export const DetailsPageWrapper = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const params = useParams();
    const { width } = useWindowSize();

    useEffect(() => {
        if (width && width > 1087) {
            router.push(`/hosting/listings/editor/${params.id}/details/photo-tour`);
        }
    }, [width, router, params.id]);

    return children;
}