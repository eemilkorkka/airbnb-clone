import Link from "next/link";
import { Menu } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { HeaderSearch } from "./HeaderSearch/HeaderSearch";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server-client";
import { Logo } from "./Logo";

export const Header = async () => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <header className="sticky top-0 flex gap-4 px-12 py-7 bg-neutral-50 shadow-sm items-center justify-between z-30">
            <Logo />
            <HeaderSearch />
            <div className="flex gap-2 items-center">
                <Link href="/login">
                    <Button variant="ghost" className="p-4 py-5 rounded-full">{user ? "Start hosting" : "Become a host"}</Button>
                </Link>
                {user && <OwnAvatar />}
                <Button variant="secondary" size="icon-lg" className="rounded-full p-5">
                    <Menu className="size-5" />
                </Button>
            </div>
        </header>
    );
}