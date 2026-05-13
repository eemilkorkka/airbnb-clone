import { HeaderSearch } from "./HeaderSearch/HeaderSearch";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Logo } from "./Logo";
import { HamburgerPopover } from "./HamburgerPopover";
import { HeaderLink } from "./HeaderLink";
import { getUser } from "@/lib/user";

export const Header = async ({ children }: { children?: React.ReactNode }) => {
    const user = await getUser();

    return (
        <header className="sticky top-0 flex gap-4 px-12 py-7 bg-neutral-50 shadow-sm items-center justify-between z-30">
            <Logo />
            {children}
            <div className="flex gap-2 items-center">
                <HeaderLink user={user} />
                {user && <OwnAvatar key={user.id} />}
                <HamburgerPopover />
            </div>
        </header>
    );
}