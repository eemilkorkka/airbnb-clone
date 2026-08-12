import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";
import { MobileTabs } from "@/components/ui/custom/MobileTabs";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Heart, Search } from "lucide-react";

const MOBILE_NAV_ITEMS = [
	{
		title: "Explore",
		href: "/",
		icon: <Search className="size-6" />,
	},
	{
		title: "Wishlists",
		href: "/wishlists",
		icon: <Heart className="size-6" />,
	},
	{
		title: "Trips",
		href: "/trips",
		icon: <Heart className="size-6" />,
	},
	{
		title: "Profile",
		href: "/users/profile",
		icon: <OwnAvatar size="sm" useLink={false} />,
	},
];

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
			<MobileTabs tabs={MOBILE_NAV_ITEMS} />
		</div>
	);
}
