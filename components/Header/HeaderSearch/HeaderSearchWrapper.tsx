"use client";

import { usePathname } from "next/navigation";
import { HeaderSearch } from "./HeaderSearch"

export const HeaderSearchWrapper = () => {
    const pathname = usePathname();
    return <HeaderSearch key={pathname} pathname={pathname} />;
}