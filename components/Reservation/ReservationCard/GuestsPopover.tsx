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

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Counter } from "@/components/ui/custom/Counter";
import { Button } from "@/components/ui/button";
import { parseAsInteger, useQueryStates } from "nuqs";

export const guestTypes = [
    {
        index: 0,
        type: "Adults",
        ageSpecification: "Age 13+",
        minValue: 1
    },
    {
        index: 1,
        type: "Children",
        ageSpecification: "Ages 2-12",
        minValue: 0
    },
    {
        index: 2,
        type: "Infants",
        ageSpecification: "Under 2",
        minValue: 0
    }
];

export const GuestsPopover = ({ maxGuestCount }: { maxGuestCount: number }) => {
    const [open, setOpen] = useState(false);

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
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger className="rounded-lg" nativeButton={false} render={
                <div className={open ? "ring-2" : undefined}>
                    <InputGroup className={cn("border-t border-t-foreground rounded-b-lg rounded-t-none focus-within:!rounded-lg !ring-0",
                        open && "rounded-lg"
                    )}>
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
            <PopoverContent className="p-1">
                {guestTypes.map((guestType) => {
                    const guestKey = guestType.type.toLowerCase() as keyof typeof guestCounts;

                    return (
                        <div key={guestType.index} className="flex justify-between items-center py-2 px-4">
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
                <Button variant="ghost" className="w-fit self-end m-4 text-base" onClick={() => setOpen(false)}>Close</Button>
            </PopoverContent>
        </Popover>
    );
}