import { AboutMe } from "@/components/Profile/AboutMe";
import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";

export default async function AboutPage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    if (!user.user_metadata.has_onboarded) {
        redirect("/onboarding");
    }
    
    return <AboutMe />;
}