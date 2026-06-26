import { DateRange } from "react-day-picker";
import { Separator } from "../../ui/separator";
import { useState } from "react";
import { format, isValid, parse } from "date-fns";

import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText
} from "../../ui/input-group";

import {
    Popover,
    PopoverContent,
    PopoverHeader,
    PopoverTrigger,
    PopoverTitle,
} from "@/components/ui/popover";

import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button";
import { createParser, useQueryState } from "nuqs";

export const parseAsShortDate = createParser({
    parse(value: string) {
        const parsed = parse(value, "yyyy/MM/dd", new Date());
        return isValid(parsed) ? parsed : null;
    },
    serialize(date: Date) {
        return format(date, "yyyy/MM/dd");
    },
});

export const ReservationDatesPicker = ({ numberOfNights }: { numberOfNights: number }) => {
    const [open, setOpen] = useState(false);
    const [checkInDate, setCheckInDate] = useQueryState("check-in", parseAsShortDate);
    const [checkOutDate, setCheckOutDate] = useQueryState("check-out", parseAsShortDate);

    const dateRange: DateRange | undefined =
        checkInDate || checkOutDate
            ? { from: checkInDate ?? undefined, to: checkOutDate ?? undefined }
            : undefined;

    const setDateRange = (range: DateRange | undefined) => {
        setCheckInDate(range?.from ?? null);
        setCheckOutDate(range?.to ?? null);
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger className="flex rounded-lg" nativeButton={false} render={
                <div className={open ? "ring-2" : undefined}>
                    <InputGroup className="border-none !ring-0">
                        <InputGroupInput
                            type="text"
                            placeholder="Add date"
                            className="hover:cursor-pointer"
                            value={dateRange?.from ? format(dateRange.from, "M/d/yy") : ""}
                        />
                        <InputGroupAddon align="block-start" className="hover:cursor-pointer">
                            <InputGroupText className="text-xs text-foreground">CHECK-IN</InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>
                    <Separator orientation="vertical" className="bg-foreground !w-[0.5px]" />
                    <InputGroup className="border-none !ring-0">
                        <InputGroupInput
                            type="text"
                            placeholder="Add date"
                            className="hover:cursor-pointer"
                            value={dateRange?.to ? format(dateRange.to, "M/d/yy") : ""}
                        />
                        <InputGroupAddon align="block-start" className="hover:cursor-pointer">
                            <InputGroupText className="text-xs text-foreground">CHECKOUT</InputGroupText>
                        </InputGroupAddon>
                    </InputGroup>
                </div>
            }>
            </PopoverTrigger>
            <PopoverContent align="end" className="justify-between w-fit h-fit p-6" side="top" sideOffset={0} alignOffset={-8}>
                <PopoverHeader>
                    <PopoverTitle className="text-xl">
                        {dateRange?.from && dateRange?.to
                            ? `${numberOfNights} nights`
                            : "Select dates"}
                    </PopoverTitle>
                    <div className="text-muted-foreground">
                        {dateRange?.from && dateRange?.to
                            ? `${format(dateRange.from, "MMM dd")}, ${dateRange.from.getFullYear()} - ${format(dateRange.to, "MMM dd")}, ${dateRange.to.getFullYear()}`
                            : "Add your travel dates for exact pricing"}
                    </div>
                </PopoverHeader>
                <Card className="mx-auto w-fit p-0 m-0 ring-0">
                    <CardContent className="p-0">
                        <Calendar
                            mode="range"
                            defaultMonth={dateRange?.from}
                            selected={dateRange}
                            onSelect={setDateRange}
                            numberOfMonths={2}
                            disabled={(date) => date < new Date()}
                            className="p-0"
                        />
                    </CardContent>
                </Card>
                <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={() => setDateRange(undefined)}>
                        Clear dates
                    </Button>
                    <Button onClick={() => setOpen(false)}>Close</Button>
                </div>
            </PopoverContent>
        </Popover>
    );
}