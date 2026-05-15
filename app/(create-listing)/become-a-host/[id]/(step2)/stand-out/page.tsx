import { BottomNavigationClient } from "@/components/CreateListing/BottomNavigationClient";
import { getUser } from "@/lib/user";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  title: "Step 2: Make your place stand out",
  description: "In this step, you'll add some additional details about your place, like amenities, photos, title and description.",
}

export default async function StandOut({ params }: { params: Promise<{ id: string }> }) {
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
                        <p>Step 2</p>
                        <h1 className="text-3xl lg:text-5xl font-semibold">Make your place stand out</h1>
                    </div>
                    <p className="text-lg max-w-lg mt-6">
                        In this step, you’ll add some of the amenities your place offers,
                        plus 5 or more photos. Then, you’ll create a title and description.
                    </p>
                </div>
                <div>
                    <video
                        src="https://stream.media.muscache.com/H0101WTUG2qWbyFhy02jlOggSkpsM9H02VOWN52g02oxhDVM.mp4?v_q=high"
                        autoPlay
                        muted
                    />
                </div>
            </div>
            <BottomNavigationClient url={`/become-a-host/${id}/amenities`} />
        </ViewTransition>
    );
}