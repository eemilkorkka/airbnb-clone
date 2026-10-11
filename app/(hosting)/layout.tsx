import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function HostingLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="sm:mt-25">
			<Header>
				<HostingNav />
			</Header>
			<main>{children}</main>
			<Footer />
		</div>
	);
}
