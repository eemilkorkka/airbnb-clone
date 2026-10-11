import { requireUser } from "@/lib/claims";
import { EditProfileForm } from "@/components/Profile/Edit/EditProfileForm";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function EditProfilePage() {
	await requireUser();

	return (
		<div className="flex w-full pb-30 px-8">
			<EditProfileForm />
		</div>
	);
}
