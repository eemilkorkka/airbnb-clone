"use client";

import { Heart } from "lucide-react";
import { Button } from "../ui/button";

export const SaveButton = () => {
    return (
        <Button variant="ghost">
            <Heart />
            <span className="underline">Save</span>
        </Button>
    );
}