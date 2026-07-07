import { Amenities } from "@/components/CreateListing/Step2/Amenities";
import { getClaims } from "@/lib/claims";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ViewTransition } from "react";

export const metadata: Metadata = {
    title: "Choose your amenities",
}

export default async function AmenitiesPage() {
    const claismData = await getClaims();

    if (!claismData?.claims) {
        redirect("/login");
    }

    if (!claismData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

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
        >
            <div className="max-w-xl w-full">
                <h1 className="text-3xl font-semibold">Tell guests what your place has to offer</h1>
                <Amenities />
            </div>
        </ViewTransition>
    );
}