import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";
import { MobileTabs } from "@/components/ui/custom/Mobile/MobileTabs";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Heart, Search } from "lucide-react";
import { LogoIcon } from "@/components/Header/Logo";
import { Tab } from "@/components/ui/custom/Mobile/Tab";
import { getClaims } from "@/lib/claims";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function MainLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const claimsData = await getClaims();

	return (
		<div className="sm:mt-25">
			<Header>
				<HeaderSearchContainer />
			</Header>
			<main>{children}</main>
			<Footer />
			<MobileTabs>
				<Tab
					title="Explore"
					href="/"
					icon={<Search className="size-6" />}
				/>
				<Tab
					title="Wishlists"
					href="/wishlists"
					icon={<Heart className="size-6" />}
				/>
				{claimsData?.claims && (
					<Tab title="Trips" href="/trips" icon={<LogoIcon />} />
				)}
				{claimsData?.claims ? (
					<Tab
						title="Profile"
						href="/users/profile"
						icon={<OwnAvatar size="sm" useLink={false} />}
						activeIconClassName="ring-2 ring-rose-600 rounded-full p-px"
					/>
				) : (
					<Tab
						title="Log in"
						href="/login"
						icon={<OwnAvatar size="sm" useLink={false} />}
					/>
				)}
			</MobileTabs>
		</div>
	);
}
