import { LoginForm } from "@/components/Login/LoginForm";
import { redirect } from "next/navigation";
import { getClaims } from "@/lib/claims";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function LoginPage() {
	const claimsData = await getClaims();

	if (claimsData?.claims) {
		redirect("/");
	}

	return (
		<div className="relative flex md:bg-[url('/airbnb/background.avif')] bg-cover h-screen">
			<div className="absolute inset-0 md:bg-black/40" />
			<div className="z-10 w-full flex justify-center">
				<LoginForm />
			</div>
		</div>
	);
}
