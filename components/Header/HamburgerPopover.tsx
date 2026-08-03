import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { Heart, CircleUserRound, Menu } from "lucide-react";
import { LogoutButton } from "./LogoutButton";
import Link from "next/link";
import { Button } from "../ui/button";
import airbnbLogoBlack from "../../public/airbnb/airbnb-symbol-black.png";
import Image from "next/image";
import { Separator } from "../ui/separator";
import { HostingToggle } from "./HostingToggle";

const links = [
    {
        href: "/wishlists",
        label: "Wishlists",
        icon: <Heart className="size-4.5" />
    },
    {
        href: "/trips",
        label: "Trips",
        icon: (
            <Image
                src={airbnbLogoBlack}
                alt="Airbnb Logo"
                width={18}
                height={18}
            />
        )
    },
    {
        href: "/users/profile",
        label: "Profile",
        icon: <CircleUserRound className="size-4.5" />
    }
];

export const HamburgerPopover = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
    return (
        <Popover>
            <PopoverTrigger
                nativeButton={false}
                render={(
                    <div className="rounded-full p-3 hover:bg-foreground/5 hover:cursor-pointer">
                        <Menu className="size-5" />
                    </div>
                )}>
            </PopoverTrigger>
            <PopoverContent align="start" className="px-0 py-4 gap-0 ring-0">
                <div className="w-full xl:hidden">
                    <HostingToggle
                        isLoggedIn={isLoggedIn}
                        linkClassName="w-full inline-flex"
                        className="w-full rounded-none justify-start py-4.5 px-5"
                    />
                    <div className="px-5 my-2">
                        <Separator />
                    </div>
                </div>
                {isLoggedIn && links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                    >
                        <Button variant="ghost" className="justify-start w-full rounded-none gap-2 py-4.5 px-5">
                            {link.icon}
                            {link.label}
                        </Button>
                    </Link>
                ))}
                {isLoggedIn && (
                    <div>
                        <div className="px-5 my-2">
                            <Separator />
                        </div>
                        <LogoutButton />
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
}