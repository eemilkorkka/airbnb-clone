import { CreateAccountForm } from "@/components/Login/CreateAccount";
import { requireUser } from "@/lib/claims";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function OnboardingPage() {
	await requireUser();

	return (
		<div className="max-w-xl mx-auto py-16">
			<CreateAccountForm />
		</div>
	);
}
