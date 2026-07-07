import { ViewTransition } from "react";
import { Location } from "@/components/CreateListing/Step1/Location";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Enter the location",
}

export default async function LocationPage() {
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
            <div className="space-y-2">
                <h1 className="text-3xl font-semibold">Where is your place located?</h1>
                <p className="text-lg text-muted-foreground">Your address is only shared with guests after they&apos;ve made a reservation.</p>
            </div>
            <Location />
        </ViewTransition>
    );
}