import { ViewTransition } from "react";
import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { NextStepButton } from "@/components/CreateListing/NextStepButton";

export const metadata: Metadata = {
    title: "Step 3: Finish your listing",
}

export default async function FinishSetupPage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    if (!user.user_metadata.has_onboarded) {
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
            default="none"
        >
            <div className="flex flex-col-reverse lg:flex-row items-center">
                <div>
                    <div className="space-y-2">
                        <p>Step 3</p>
                        <h1 className="text-3xl lg:text-5xl font-semibold">Finish up and publish</h1>
                    </div>
                    <p className="text-lg max-w-lg mt-6">
                        Finally, you&apos;ll set up pricing, and publish your listing.
                    </p>
                </div>
                <div>
                    <video
                        src="https://stream.media.muscache.com/KeNKUpa01dRaT5g00SSBV95FqXYkqf01DJdzn01F1aT00vCI.mp4?v_q=high"
                        autoPlay
                        muted
                    />
                </div>
            </div>
            <NextStepButton href="/pricing" />
        </ViewTransition>
    );
}