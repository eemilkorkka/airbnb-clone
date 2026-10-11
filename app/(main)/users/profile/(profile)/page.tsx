import { AboutMe } from "@/components/Profile/AboutMe";
import { OwnProfileCard } from "@/components/Profile/OwnProfileCard";
import { requireUser } from "@/lib/claims";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function OwnProfilePage() {
	await requireUser();

	return (
		<div>
			<div className="hidden md:inline">
				<AboutMe />
			</div>
			<div className="flex flex-col items-center md:hidden">
				<div>
					<h1 className="text-3xl font-semibold">Profile</h1>
					<OwnProfileCard />
				</div>
			</div>
		</div>
	);
}
