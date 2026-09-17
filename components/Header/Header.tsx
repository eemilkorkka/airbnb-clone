import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Logo } from "./Logo";
import { HamburgerPopover } from "./HamburgerPopover";
import { HostingToggle } from "./HostingToggle";
import { getClaims } from "@/lib/claims";
import { Categories } from "./Categories";
import { HeaderContainer } from "./HeaderWrapper";

interface HeaderProps {
	children?: React.ReactNode;
	className?: string;
}

export const Header = async ({ children, className }: HeaderProps) => {
	const claimsData = await getClaims();

	return (
		<HeaderContainer className={className}>
			<div className="flex items-center justify-between">
				<Logo />
				<Categories />
				<div className="flex gap-2 items-center">
					<HostingToggle isLoggedIn={!!claimsData?.claims} />
					{claimsData?.claims && <OwnAvatar />}
					<HamburgerPopover isLoggedIn={!!claimsData?.claims} />
				</div>
			</div>
			{children}
		</HeaderContainer>
	);
};
