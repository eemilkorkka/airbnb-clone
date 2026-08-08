import { CreateAccountForm } from "@/components/Login/CreateAccount";
import { getClaims } from "@/lib/claims";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
    const claismData = await getClaims();

    if (!claismData?.claims) {
        redirect("/login");
    }

    if (!claismData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    return (
        <div className="max-w-xl mx-auto py-16">
            <CreateAccountForm />
        </div>
    );
}