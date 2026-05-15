import { ViewTransition } from "react";
import { getUser } from "@/lib/user";
import { BottomNavigationClient } from "@/components/CreateListing/BottomNavigationClient";
import { redirect } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tell us about your place",
  description: "In this step, you'll provide some basic information about your place.",
}

export default async function AboutYourPlacePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user = await getUser();

    if (!user) {
        redirect("/login")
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
                        <p>Step 1</p>
                        <h1 className="text-3xl lg:text-5xl font-semibold">About your place</h1>
                    </div>
                    <p className="text-lg max-w-lg mt-6">
                        In this step, we'll ask you which type of property you have and if guests will book the entire place
                        or just a room. Then let us know the location and how many guests can stay.
                    </p>
                </div>
                <div>
                    <video
                        src="https://stream.media.muscache.com/zFaydEaihX6LP01x8TSCl76WHblb01Z01RrFELxyCXoNek.mp4?v_q=high"
                        autoPlay
                        muted
                    />
                </div>
            </div>
            <BottomNavigationClient url={`/become-a-host/${id}/structure`} />
        </ViewTransition>
    );
}