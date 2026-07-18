import { format } from "date-fns";

import {
    Popover,
    PopoverContent,
    PopoverHeader,
    PopoverTrigger,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { DateInput } from "./DateInput";
import { Separator } from "@/components/ui/separator";
import { DateRangePicker } from "../ReservationCalendar/DateRangePicker";
import { ReservationDetails } from "../ReservationDetails";
import { cn } from "@/lib/utils";

interface ReservationDatesPickerProps {
    open: boolean;
    guestsPopoverOpen?: boolean;
    onOpenChange: (open: boolean) => void;
}

export const ReservationDatesPicker = ({ open, guestsPopoverOpen, onOpenChange }: ReservationDatesPickerProps) => {
    const {
        dateRange,
        setDateRange,
        setCheckInDate,
        setCheckOutDate,
        bookedDates
    } = useListingReservationContext();

    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger className={cn("flex rounded-lg", !open && "rounded-b-none")} nativeButton={false} render={
                <div className={cn(open ? "ring-2" : !guestsPopoverOpen && "border-b border-foreground")}>
                    <DateInput
                        title="CHECK-IN"
                        value={dateRange?.from ? format(dateRange.from, "M/d/yy") : ""}
                        open={open}
                        name="check-in"
                        onClear={() => setCheckInDate(null)}
                    />
                    <Separator orientation="vertical" className="bg-foreground !w-[0.5px]" />
                    <DateInput
                        title="CHECK-OUT"
                        value={dateRange?.to ? format(dateRange.to, "M/d/yy") : ""}
                        open={open}
                        name="check-out"
                        onClear={() => setCheckOutDate(null)}
                    />
                </div>
            }>
            </PopoverTrigger>
            <PopoverContent align="end" className="justify-between w-fit h-fit p-6" side="top" sideOffset={0} alignOffset={-8}>
                <PopoverHeader>
                    <ReservationDetails />
                </PopoverHeader>
                <DateRangePicker dateRange={dateRange} onDateRangeSelect={setDateRange} bookedDates={bookedDates}>
                    <Button onClick={() => onOpenChange(false)}>Close</Button>
                </DateRangePicker>
            </PopoverContent>
        </Popover>
    );
}