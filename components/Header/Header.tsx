import Link from "next/link";
import { Logo } from "../Logo";
import { Menu } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { HeaderSearch } from "./HeaderSearch/HeaderSearch";
import { OwnAvatar } from "../User/OwnAvatar";

export const Header = () => {
    return (
        <header className="sticky top-0 flex gap-4 px-12 py-7 bg-neutral-50 shadow-sm items-center justify-between z-30">
            <Logo />
            <HeaderSearch />
            <div className="flex gap-4 items-center">
                <Link href="/login">
                    <Button variant="ghost" className="p-4 py-5 rounded-full">Become a host</Button>
                </Link>
                <OwnAvatar />
                <Button variant="secondary" size="icon-lg" className="rounded-full p-5">
                    <Menu className="size-5" />
                </Button>
            </div>
        </header>
    );
}