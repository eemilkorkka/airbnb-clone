import { cn } from "@/lib/utils";

interface HeaderSearchOptionProps {
    title: string;
    placeholder?: string;
    children?: React.ReactNode;
    activeTabText?: string | null;
    isMinimized?: boolean;
    className?: string;
    titleClassName?: string;
    placeholderClassName?: string;
    ref: React.Ref<HTMLDivElement>;
    onClick: () => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export const HeaderSearchOption = ({ 
    title, 
    placeholder, 
    children, 
    activeTabText, 
    isMinimized, 
    className, 
    titleClassName, 
    placeholderClassName,
    ref, 
    onClick, 
    onMouseEnter: onHover,
    onMouseLeave: onHoverLeave
}: HeaderSearchOptionProps) => {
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
            onMouseOver={onHover}
            onMouseLeave={onHoverLeave}
        >
            <p className={cn("text-sm font-semibold text-nowrap", titleClassName)}>
                {title}
            </p>
            {!isMinimized && placeholder && (
                <span className={cn("text-sm text-muted-foreground", placeholderClassName)}>
                    {placeholder}
                </span>
            )}
            {children}
        </div>
    );
}