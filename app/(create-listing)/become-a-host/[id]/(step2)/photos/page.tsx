import { ViewTransition } from "react";
import { Metadata } from "next";
import { Photos } from "@/components/CreateListing/Step2/Photos/Photos";
import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Add photos of your place",
}

export default async function PhotosPage() {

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
            <div className="w-full max-w-3xl">
                <Photos />
            </div>
        </ViewTransition>
    );
}