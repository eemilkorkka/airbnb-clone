import { redirect } from "next/navigation";
import { getUser } from "@/lib/user";
import { EditProfileForm } from "@/components/Profile/Edit/EditProfileForm";

export default async function EditProfilePage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    if (!user.user_metadata.has_onboarded) {
        redirect("/onboarding");
    }

    return (
        <div className="flex w-full pb-30 px-8">
            <EditProfileForm />
        </div>
    );
}