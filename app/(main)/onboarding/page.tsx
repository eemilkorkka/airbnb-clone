import { CreateAccountForm } from "@/components/Login/CreateAccount";
import { requireUser } from "@/lib/claims";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export default async function OnboardingPage() {
	await requireUser();

	return (
		<div className="max-w-xl mx-auto py-16">
			<CreateAccountForm />
		</div>
	);
}
