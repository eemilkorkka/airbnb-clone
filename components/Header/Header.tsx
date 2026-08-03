import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Logo } from "./Logo";
import { HamburgerPopover } from "./HamburgerPopover";
import { HostingToggle } from "./HostingToggle";
import { getClaims } from "@/lib/claims";
import { cn } from "@/lib/utils";
import { Categories } from "./Categories";
import { HeaderProvider } from "@/context/HeaderContext";

interface HeaderProps {
    children?: React.ReactNode;
    className?: string;
}

export const Header = async ({ children, className }: HeaderProps) => {
    const claimsData = await getClaims();

    return (
        <HeaderProvider>
            <header className={cn("sticky top-0 px-12 py-7 bg-neutral-50 shadow-sm z-50 flex flex-col gap-8", className)}>
                <div className="flex items-center justify-between">
                    <Logo />
                    <Categories />
                    <div className="flex gap-2 items-center">
                        <HostingToggle isLoggedIn={!!claimsData?.claims} />
                        {claimsData?.claims && <OwnAvatar key={claimsData.claims.sub} />}
                        <HamburgerPopover isLoggedIn={!!claimsData?.claims} />
                    </div>
                </div>
                {children}
            </header>
        </HeaderProvider>
    );
}