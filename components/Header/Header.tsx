import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Logo } from "./Logo";
import { HamburgerPopover } from "./HamburgerPopover";
import { HeaderLink } from "./HeaderLink";
import { getUser } from "@/lib/user";
import { cn } from "@/lib/utils";

interface HeaderProps {
    children?: React.ReactNode;
    className?: string;
}

export const Header = async ({ children, className }: HeaderProps) => {
    const user = await getUser();

    return (
        <header className={cn("sticky top-0 flex gap-4 px-12 py-7 bg-neutral-50 shadow-sm items-center justify-between z-50", className)}>
            <Logo />
            {children}
            <div className="flex gap-2 items-center">
                <HeaderLink isLoggedIn={!!user} />
                {user && <OwnAvatar key={user.id} />}
                <HamburgerPopover isLoggedIn={!!user} />
            </div>
        </header>
    );
}