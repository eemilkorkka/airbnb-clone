"use client";

import { useCreateListing } from "@/context/CreateListingContext";
import { createPortal } from "react-dom";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { useParams, useRouter } from "next/navigation";
import { startTransition } from "react";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

interface NextStepButtonProps {
    disabled?: boolean;
    pending?: boolean;
    href?: string;
}

export const NextStepButton = ({ disabled, pending, href }: NextStepButtonProps) => {
    const { bottomNavButtonsNode } = useCreateListing();
    const params = useParams();
    const router = useRouter();

    const handleClick = () => {
        if (href) {
            startTransition(() => {
                router.push(`/become-a-host/${params.id}${href}`, { transitionTypes: ["nav-forward"] });
            });
        }
    }

    return bottomNavButtonsNode ? (
        createPortal(
            <Button
                disabled={disabled || pending}
                form={CREATE_LISTING_FORM_ID}
                type={href ? "button" : "submit"}
                className="py-5 px-8"
                onClick={href ? handleClick : undefined}
            >
                Next
                {pending && <Spinner />}
            </Button>,
            bottomNavButtonsNode)
    ) : null;
}