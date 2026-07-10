import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface CounterProps {
    value: number;
    onIncrement: () => void;
    onDecrement: () => void;
    maxValue?: number;
    minValue?: number;
    showSuffix?: boolean;
    disabled?: boolean;
}

export const Counter = ({
    value,
    onIncrement,
    onDecrement,
    maxValue,
    minValue = 1,
    showSuffix = false,
    disabled = false
}: CounterProps) => {
    return (
        <div className="flex items-center gap-4">
            <Button disabled={value <= minValue} variant="secondary" className="rounded-full" size="icon" onClick={onDecrement}>
                <Minus />
            </Button>
            <span>{value}{showSuffix && maxValue && value >= maxValue && "+"}</span>
            <Button disabled={disabled || (maxValue ? value >= maxValue : false)} variant="secondary" className="rounded-full" size="icon" onClick={onIncrement}>
                <Plus />
            </Button>
        </div>
    );
}