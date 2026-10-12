import { AboutMe } from "@/components/Profile/AboutMe";
import { requireUser } from "@/lib/claims";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export default async function AboutPage() {
	await requireUser();

	return <AboutMe />;
}
