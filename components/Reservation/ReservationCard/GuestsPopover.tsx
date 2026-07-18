import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover";

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText
} from "@/components/ui/input-group";

import { Counter } from "@/components/ui/custom/Counter";
import { Button } from "@/components/ui/button";
import { parseAsInteger, useQueryStates } from "nuqs";
import { guestTypes } from "@/types/Guests";

interface GuestsPopoverProps {
    maxGuestCount: number;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const GuestsPopover = ({ maxGuestCount, open, onOpenChange }: GuestsPopoverProps) => {
    const [guestCounts, setGuestCounts] = useQueryStates({
        adults: parseAsInteger.withDefault(1).withOptions({ clearOnDefault: false }),
        children: parseAsInteger.withDefault(0),
        infants: parseAsInteger.withDefault(0),
    });

    const totalGuests = guestCounts.adults + guestCounts.children;

    const increment = (type: string) => {
        setGuestCounts({
            ...guestCounts,
            [type]: guestCounts[type as keyof typeof guestCounts] + 1
        });
    }

    const decrement = (type: string) => {
        setGuestCounts({
            ...guestCounts,
            [type]: guestCounts[type as keyof typeof guestCounts] - 1
        });
    }

    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger className="rounded-lg" nativeButton={false} render={
                <div className={open ? "ring-2" : undefined}>
                    <InputGroup className="border-none">
                        <InputGroupInput
                            type="text"
                            value={`${totalGuests} guest${totalGuests > 1 ? "s" : ""}`}
                            className="hover:cursor-pointer"
                        />
                        <InputGroupAddon align="block-start" className="hover:cursor-pointer">
                            <InputGroupText className="text-xs text-foreground">GUESTS</InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>
                </div>
            }>
            </PopoverTrigger>
            <PopoverContent className="px-4">
                {guestTypes.map((guestType) => {
                    const guestKey = guestType.type.toLowerCase() as keyof typeof guestCounts;

                    return (
                        <div key={guestType.index} className="flex justify-between items-center py-2">
                            <div className="flex flex-col">
                                <div className="font-semibold text-base">{guestType.type}</div>
                                <div className="text-base text-muted-foreground">{guestType.ageSpecification}</div>
                            </div>
                            <Counter
                                value={guestCounts[guestKey]}
                                minValue={guestType.minValue}
                                maxValue={maxGuestCount}
                                disabled={guestCounts.adults + guestCounts.children >= maxGuestCount && guestKey !== "infants"}
                                onIncrement={() => {
                                    increment(guestKey);
                                }} onDecrement={() => {
                                    decrement(guestKey);
                                }}
                            />
                        </div>
                    );
                })}
                <p className="text-sm">This place has a maximum of {maxGuestCount} guests, not including infants.</p>
                <Button size="lg" variant="ghost" className="w-fit self-end text-base" onClick={() => onOpenChange(false)}>Close</Button>
            </PopoverContent>
        </Popover>
    );
}