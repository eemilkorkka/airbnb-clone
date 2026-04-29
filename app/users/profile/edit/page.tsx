import { redirect } from "next/navigation";
import { getUser } from "@/lib/user";
import { EditProfileForm } from "@/components/Profile/Edit/EditProfileForm";

export default async function EditProfilePage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="flex w-full">
            <EditProfileForm />
        </div>
    );
}