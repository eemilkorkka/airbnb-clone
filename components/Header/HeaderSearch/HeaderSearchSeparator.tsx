import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface HeaderSearchSeparatorProps {
    showSeparator?: boolean;
    activeTab?: HTMLDivElement | null;
    isMinimized?: boolean;
}

export const HeaderSearchSeparator = ({ showSeparator = true, activeTab, isMinimized = false }: HeaderSearchSeparatorProps) => {
    return (
        <>
            {showSeparator && (
                <Separator
                    className={cn("my-auto", isMinimized ? "h-5" : "h-8", activeTab !== null && "bg-neutral-300")}
                    orientation="vertical"
                />
            )}
        </>
    );
}