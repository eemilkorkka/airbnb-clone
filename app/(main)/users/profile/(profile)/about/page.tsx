import { AboutMe } from "@/components/Profile/AboutMe";
import { requireUser } from "@/lib/claims";

export default async function AboutPage() {
	await requireUser();

	return <AboutMe />;
}
