import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface HeaderSearchOptionProps {
    title: string;
    placeholder?: string;
    children?: React.ReactNode;
    activeTabText?: string | null;
    minimized: boolean;
    onClick: () => void;
}

export const HeaderSearchOption = forwardRef<HTMLDivElement, HeaderSearchOptionProps>(
    ({ title, placeholder, children, activeTabText, minimized, onClick }, ref) => {
        return (
            <div
                ref={ref}
                className={cn("relative rounded-full py-2.5 hover:cursor-pointer grow-1 z-20",
                    minimized ? "px-4" : "px-8",
                    !minimized && "min-w-0 flex-1 z-20",
                    !activeTabText && "hover:bg-border",
                )}
                onClick={onClick}
            >
                <p className={cn("text-sm font-semibold text-nowrap", minimized && title !== "Add guests" && "text-center")}>{title}</p>
                {!minimized && (
                    <>
                        {placeholder && <span className="text-sm text-muted-foreground">{placeholder}</span>}
                        {children}
                    </>
                )}
                {minimized && title === "Add guests" && children}
            </div>
        );
    }
);