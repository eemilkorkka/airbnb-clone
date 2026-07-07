import { AboutMe } from "@/components/Profile/AboutMe";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";

export default async function AboutPage() {
    const claismData = await getClaims();

    if (!claismData?.claims) {
        redirect("/login");
    }

    if (!claismData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    return <AboutMe />;
}