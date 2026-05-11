import { CreateAccountForm } from "@/components/Login/CreateAccount";
import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    if (user?.user_metadata.has_onboarded) {
        redirect("/");
    }

    return (
        <div className="max-w-xl mx-auto py-16">
            <CreateAccountForm />
        </div>
    )
}