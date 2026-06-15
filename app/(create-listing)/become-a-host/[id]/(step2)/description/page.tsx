import { ViewTransition } from "react";
import { BottomNavigation } from "@/components/CreateListing/BottomNavigation";
import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { Description } from "@/components/CreateListing/Step2/Description";

export const metadata: Metadata = {
    title: "Describe your place",
}

export default async function DescriptionPage({ params }: { params: { id: string } }) {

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
            <div className="h-full max-w-xl w-full space-y-6 my-35">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold">Create your description</h1>
                    <p className="text-lg text-muted-foreground">Share what makes your place special.</p>
                </div>
                <Description />
            </div>
            <BottomNavigation />
        </ViewTransition>
    );
}