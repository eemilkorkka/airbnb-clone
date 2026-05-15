import { Metadata } from "next";
import { ViewTransition } from "react";

export const metadata: Metadata = {
    title: "Choose your amenities",
}

export default function Amenities() {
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
            <div className="space-y-2">
                <h1 className="text-3xl font-semibold">Tell guests what your place has to offer</h1>
                <p className="text-lg text-muted-foreground">You can add more amenities after you publish your listing.</p>
            </div>
        </ViewTransition>
    );
}