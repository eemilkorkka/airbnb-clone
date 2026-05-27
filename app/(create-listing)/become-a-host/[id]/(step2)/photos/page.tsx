import { ViewTransition } from "react";
import { Metadata } from "next";
import { Photos } from "@/components/CreateListing/Step2/Photos/Photos";

export const metadata: Metadata = {
    title: "Add photos of your place",
}

export default function PhotosPage() {
    return (
        <ViewTransition
            enter={{
                "nav-forward": "nav-forward",
                "nav-back": "nav-back",
                default: "none",
            }}
            exit={{
                "nav-forward": "nav-forward",
                "nav-back": "nav-back",
                default: "none",
            }}
            default="none"
        >
            <div className="w-full max-w-3xl">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold">Add some photos of your house</h1>
                    <p className="text-muted-foreground text-lg">
                        You'll need 5 photos to get started. You can add more or make changes later.
                    </p>
                </div>
                <Photos />
            </div>
        </ViewTransition>
    );
}