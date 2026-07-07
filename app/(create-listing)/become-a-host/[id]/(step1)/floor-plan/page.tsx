import { FloorPlan } from "@/components/CreateListing/Step1/FloorPlan";
import { getClaims } from "@/lib/claims";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  title: "Select the total guests",
}

export default async function FloorPlanPage() {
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
            <div className="max-w-xl w-full flex flex-col justify-center">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold">Share some basics about your place</h1>
                    <p className="text-lg text-muted-foreground">You&apos;ll add more details later, like bed types.</p>
                </div>
                <FloorPlan />
            </div>
        </ViewTransition>
    );
}