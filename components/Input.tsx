import { cn } from "@/lib/utils";
import { InputHTMLAttributes, useState } from "react";
import { CircleAlert } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string | null;
}

export const Input = ({ error, label, ...props }: InputProps) => {

    const [textLength, setTextLength] = useState(props.value?.toString().length || 0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (props.maxLength) {
            setTextLength(e.target.value.length);
        }

        props.onChange?.(e);
    }

    return (
        <>
            <div>
                <div className="group relative">
                    <input  {...props} className={cn("w-full border border-zinc-500 rounded-lg p-3 py-4 focus:outline-none text-base focus:border-black",
                        error && "border-destructive bg-destructive/5 focus:ring-2 focus:ring-destructive/50",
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
                </div>
                {props.maxLength && (
                    <p className="text-end text-muted-foreground text-sm p-2">
                        <span className="font-bold">{props.maxLength - textLength}</span> characters available
                    </p>
                )}
            </div>
            {error && (
                <p className="flex items-center gap-1 text-destructive text-sm">
                    <CircleAlert className="size-4 stroke-white" fill="currentColor" />
                    {error}
                </p>
            )}
        </>
    );
}