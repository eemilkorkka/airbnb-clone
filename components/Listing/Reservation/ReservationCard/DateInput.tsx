import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText
} from "@/components/ui/input-group";

import { X } from "lucide-react";

interface DateInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    title: string;
    open: boolean;
    onClear: () => void;
}

export const DateInput = ({ title, open, onClear, ...props }: DateInputProps) => {
    
    const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onClear();
    }
    
    return (
        <InputGroup className="border-none !ring-0">
            <InputGroupInput
                type="text"
                placeholder="Add date"
                className="hover:cursor-pointer"
                {...props}
            />
            {open && props.value && (
                <InputGroupAddon align="inline-end" className="absolute right-1 top-1/2 -translate-y-1/2 hover:cursor-pointer">
                    <InputGroupButton
                        size="icon-xs"
                        variant="ghost"
                        className="rounded-full"
                        onClick={handleClear}
                    >
                        <X />
                    </InputGroupButton>
                </InputGroupAddon>
            )}
            <InputGroupAddon align="block-start" className="hover:cursor-pointer">
                <InputGroupText className="text-xs text-foreground">{title}</InputGroupText>
            </InputGroupAddon>
        </InputGroup>
    );
}