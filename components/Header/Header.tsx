import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Logo } from "./Logo";
import { HamburgerPopover } from "./HamburgerPopover";
import { HostingToggle } from "./HostingToggle";
import { getClaims } from "@/lib/claims";
import { Categories } from "./Categories";
import { HeaderContainer } from "./HeaderWrapper";
import { Suspense } from "react";

interface HeaderProps {
	children?: React.ReactNode;
	className?: string;
}

export const Header = ({ children, className }: HeaderProps) => {
	return (
		<HeaderContainer className={className}>
			<div className="flex items-center justify-between">
				<Logo />
				<Categories />
				<Suspense fallback={null}>
					<AuthHeaderActions />
				</Suspense>
			</div>
			{children}
		</HeaderContainer>
	);
};

async function AuthHeaderActions() {
	const claimsData = await getClaims();

	return (
		<div className="flex gap-2 items-center">
			<HostingToggle isLoggedIn={!!claimsData?.claims} />
			{claimsData?.claims && <OwnAvatar />}
			<HamburgerPopover isLoggedIn={!!claimsData?.claims} />
		</div>
	);
}
