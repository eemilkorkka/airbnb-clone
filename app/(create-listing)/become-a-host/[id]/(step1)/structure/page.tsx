import { ViewTransition } from "react";
import { Structure } from "@/components/CreateListing/Step1/Structure";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Choose your property type",
}

export default async function StructurePage() {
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
            <h1 className="text-3xl font-semibold">Which of these best describes your place?</h1>
            <Structure />
        </ViewTransition>
    );
}