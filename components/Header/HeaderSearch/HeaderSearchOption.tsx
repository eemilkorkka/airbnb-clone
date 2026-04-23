import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface HeaderSearchOptionProps {
    title: string;
    placeholder?: string;
    children?: React.ReactNode;
    activeTabText?: string | null;
    isMinimized?: boolean;
    className?: string;
    titleClassName?: string;
    onClick: () => void;
}

export const HeaderSearchOption = forwardRef<HTMLDivElement, HeaderSearchOptionProps>(
    ({ title, placeholder, children, activeTabText, isMinimized, className, titleClassName, onClick }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    "relative rounded-full py-2.5 hover:cursor-pointer min-w-0 flex-1 grow-1 z-20",
                    isMinimized ? "px-4" : "px-8",
                    !activeTabText && "hover:bg-border",
                    className
                )}
                onClick={onClick}
            >
                <p className={cn("text-sm font-semibold text-nowrap", titleClassName)}>
                    {title}
                </p>
                {!isMinimized && placeholder && (
                    <span className="text-sm text-muted-foreground">{placeholder}</span>
                )}
                {children}
            </div>
        );
    }
);