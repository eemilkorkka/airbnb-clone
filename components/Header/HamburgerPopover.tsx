import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

import { Menu } from "lucide-react";
import { LogoutButton } from "./LogoutButton";

export const HamburgerPopover = () => {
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
            <PopoverContent align="start">
                <LogoutButton />
            </PopoverContent>
        </Popover>
    );
}