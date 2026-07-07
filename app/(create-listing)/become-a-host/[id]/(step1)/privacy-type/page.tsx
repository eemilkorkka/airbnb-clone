import { ViewTransition } from "react";
import { PrivacyType } from "@/components/CreateListing/Step1/PrivacyType";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Choose the type of place you have",
}

export default async function PrivacyTypePage() {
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
            <h1 className="text-3xl font-semibold">What type of place will guests have?</h1>
            <PrivacyType />
        </ViewTransition>
    );
}