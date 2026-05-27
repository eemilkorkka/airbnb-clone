import { Amenities } from "@/components/CreateListing/Step2/Amenities";
import { Metadata } from "next";
import { ViewTransition } from "react";

export const metadata: Metadata = {
    title: "Choose your amenities",
}

export default function AmenitiesPage() {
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
            <div className="max-w-xl w-full">
                <h1 className="text-3xl font-semibold">Tell guests what your place has to offer</h1>
                <Amenities />
            </div>
        </ViewTransition>
    );
}