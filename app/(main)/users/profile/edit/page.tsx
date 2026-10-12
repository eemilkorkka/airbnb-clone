import { requireUser } from "@/lib/claims";
import { EditProfileForm } from "@/components/Profile/Edit/EditProfileForm";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export default async function EditProfilePage() {
	await requireUser();

	return (
		<div className="flex w-full pb-30 px-8">
			<EditProfileForm />
		</div>
	);
}
