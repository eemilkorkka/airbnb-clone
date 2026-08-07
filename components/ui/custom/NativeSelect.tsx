import { NativeSelect as ShadcnNativeSelect, NativeSelectOption, NativeSelectProps } from "@/components/ui/native-select";
import { cn } from "@/lib/utils";

interface Props extends NativeSelectProps {
    placeholder: string;
    children: React.ReactNode;
}

export const NativeSelect = ({ placeholder, children, ...props }: Props) => {
    return (
        <div className="group relative">
            <ShadcnNativeSelect
                size={props.size ?? "lg"}
                className="w-full text-lg"
                selectClassName="pt-3 focus-visible:ring-0 focus-visible:border-primary focus-visible:border-2 hover:cursor-pointer"
                value={props.value}
                onChange={(e) => props.onChange?.(e)}
            >
                <NativeSelectOption value=""></NativeSelectOption>
                {children}
            </ShadcnNativeSelect>
            <label className={cn("absolute top-1/2 -translate-y-1/2 group-focus-within:top-3 group-focus-within:text-xs transition-all duration-200 ease-in-out left-4 text-sm text-muted-foreground",
                props.value && "top-3 text-xs"
            )}>
                {placeholder}
            </label>
        </div>
    );
}