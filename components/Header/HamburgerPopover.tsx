import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { LogoutButton } from "./LogoutButton";

export const HamburgerPopover = () => {
    return (
        <Popover>
            <PopoverTrigger nativeButton={true} render={(
                <Button variant="secondary" size="icon-lg" className="rounded-full p-5">
                    <Menu className="size-5" />
                </Button>
            )}>
            </PopoverTrigger>
            <PopoverContent align="start">
                <LogoutButton />
            </PopoverContent>
        </Popover>
    );
}