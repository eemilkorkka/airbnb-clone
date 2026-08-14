import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";
import { MobileTabs } from "@/components/ui/custom/Mobile/MobileTabs";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Heart, Search } from "lucide-react";
import { LogoIcon } from "@/components/Header/Logo";
import { Tab } from "@/components/ui/custom/Mobile/Tab";

export default function MainLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div>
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
				<Tab title="Trips" href="/trips" icon={<LogoIcon />} />
				<Tab
					title="Profile"
					href="/users/profile"
					icon={<OwnAvatar size="sm" useLink={false} />}
					activeIconClassName="ring-2 ring-rose-600 rounded-full p-px"
				/>
			</MobileTabs>
		</div>
	);
}
