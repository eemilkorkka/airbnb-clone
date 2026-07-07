import { redirect } from "next/navigation";
import { getClaims } from "@/lib/claims";
import { EditProfileForm } from "@/components/Profile/Edit/EditProfileForm";

export default async function EditProfilePage() {
    const claimsData = await getClaims();

    if (!claimsData?.claims) {
        redirect("/login");
    }

    if (!claimsData.claims.user_metadata?.has_onboarded) {
        redirect("/onboarding");
    }

    return (
        <div className="flex w-full pb-30 px-8">
            <EditProfileForm />
        </div>
    );
}