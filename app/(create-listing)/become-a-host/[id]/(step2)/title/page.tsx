import { ViewTransition } from "react";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { Title } from "@/components/CreateListing/Step2/Title";

export const metadata: Metadata = {
    title: "Give your place a title",
}

export default async function TitlePage() {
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
            <div className="h-full space-y-6">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold">Now, let&apos;s give your house a title</h1>
                    <p className="text-lg text-muted-foreground">Short titles work best. Have fun with it—you can always change it later.</p>
                </div>
                <Title />
            </div>
        </ViewTransition>
    );
}