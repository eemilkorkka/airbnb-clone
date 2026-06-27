"use client";

import { Share } from "lucide-react";
import { Button } from "../ui/button";
import { toastSuccess } from "@/lib/toast";

export const ShareButton = () => {

    const copyUrlToClipboard = () => {
        navigator.clipboard.writeText(window.location.href);
        toastSuccess("Link copied");
    }

    return (
        <Button variant="ghost" onClick={copyUrlToClipboard}>
            <Share />
            <span className="underline">Share</span>
        </Button>
    );
}