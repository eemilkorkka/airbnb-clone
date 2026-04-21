import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface HeaderSearchSeparatorProps {
    showSeparator?: boolean;
    activeTab?: HTMLDivElement | null;
}

export const HeaderSearchSeparator = ({ showSeparator, activeTab }: HeaderSearchSeparatorProps) => {
    return (
        <>
            {showSeparator && (
                <Separator
                    className={cn("h-8 my-auto", activeTab !== null && "bg-neutral-300")}
                    orientation="vertical"
                />
            )}
        </>
    );
}