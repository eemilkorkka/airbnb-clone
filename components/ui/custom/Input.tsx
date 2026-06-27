import { InputHTMLAttributes, useState } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input as ShadcnInput } from "@/components/ui/input";
import { FieldError } from "../field";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string | null;
    children?: React.ReactNode;
}

export const Input = ({ error, label, children, ...props }: InputProps) => {

    const [textLength, setTextLength] = useState(props.value?.toString().length ?? 0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (props.maxLength) {
            setTextLength(e.target.value.length);
        }

        if (props.onChange) {
            props.onChange(e);
        }
    }

    return (
        <>
            <div>
                <div className="group relative">
                    <ShadcnInput
                        {...props}
                        aria-invalid={Boolean(error)}
                        className={cn(
                            "border rounded-lg h-14 px-3.5 text-base focus-visible:ring-0 text-base focus-visible:border-primary",
                            error && "border-destructive bg-destructive/5 focus-visible:ring-destructive/20"
                        )}
                        onChange={handleChange}
                    />
                    {label && (
                        <label className={cn("pointer-events-none absolute top-1/2 left-4 group-focus-within:top-3 group-focus-within:left-3.5 group-focus-within:text-xs",
                            "text-muted-foreground -translate-y-1/2 transition-all duration-200 ease-in-out",
                            props.value && "top-3 left-3.5 text-xs",
                            error && "text-destructive"
                        )}>
                            {label}
                        </label>
                    )}
                    {children}
                </div>
                {props.maxLength && (
                    <p className="text-end text-muted-foreground text-sm p-2">
                        <span className="font-bold">{props.maxLength - textLength}</span> characters available
                    </p>
                )}
            </div>
            {error && (
                <FieldError className="flex items-center gap-1 text-destructive text-sm">
                    <CircleAlert className="size-4 stroke-white" fill="currentColor" />
                    {error}
                </FieldError>
            )}
        </>
    );
}