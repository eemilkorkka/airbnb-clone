import { Textarea as ShadcnTextarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TextareaProps extends React.ComponentProps<"textarea"> {
    className?: string;
    parentClassName?: string;
}

export const Textarea = ({ className, parentClassName, ...props }: TextareaProps) => {
    const value = props.value ? props.value.toString() : "";
    const defaultValue = props.defaultValue ? props.defaultValue.toString() : "";
    const valueLength = value.length || defaultValue.length || 0;

    const [textLength, setTextLength] = useState(valueLength);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (props.maxLength) {
            setTextLength(e.target.value.length);
        }

       if (props.onChange) {
            props.onChange(e);
        }
    }
    
    return (
        <div className={cn("relative", parentClassName)}>
            <ShadcnTextarea
                className={className}
                {...props}
                onChange={handleChange}
            />
            {props.maxLength && (
                <p className="text-end text-muted-foreground text-sm p-2">
                    <span className="font-bold">{props.maxLength - textLength}</span> characters available
                </p>
            )}
        </div>
    );
}