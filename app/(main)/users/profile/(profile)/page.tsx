import { AboutMe } from "@/components/Profile/AboutMe";
import { OwnProfileCard } from "@/components/Profile/OwnProfileCard";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";

export default async function OwnProfilePage() {
   const claismData = await getClaims();

    if (!claismData?.claims) {
        redirect("/login");
    }

    if (!claismData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    return (
        <div>
            <div className="hidden md:inline">
                <AboutMe />
            </div>
            <div className="flex flex-col items-center md:hidden">
                <div>
                    <h1 className="text-3xl font-semibold">Profile</h1>
                    <OwnProfileCard />
                </div>
            </div>
        </div>
    )
}