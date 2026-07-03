import { format } from "date-fns";

import {
    Popover,
    PopoverContent,
    PopoverHeader,
    PopoverTrigger,
    PopoverTitle,
    PopoverDescription,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { DateRangePicker } from "@/components/Listing/Reservation/ReservationCalendar/DateRangePicker";
import { DateInput } from "./DateInput";
import { Separator } from "@/components/ui/separator";

interface ReservationDatesPickerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const ReservationDatesPicker = ({ open, onOpenChange}: ReservationDatesPickerProps) => {
    const {
        dateRange,
        setDateRange,
        setCheckInDate,
        setCheckOutDate,
        numberOfNights,
        bookedDates
    } = useListingReservationContext();

    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger className="flex rounded-lg" nativeButton={false} render={
                <div className={open ? "ring-2" : undefined}>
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
                    <PopoverTitle className="text-xl">
                        {dateRange?.from && dateRange?.to
                            ? `${numberOfNights} nights`
                            : "Select dates"}
                    </PopoverTitle>
                    <PopoverDescription>
                        {dateRange?.from && dateRange?.to
                            ? `${format(dateRange.from, "MMM dd")}, ${dateRange.from.getFullYear()} - ${format(dateRange.to, "MMM dd")}, ${dateRange.to.getFullYear()}`
                            : "Add your travel dates for exact pricing"}
                    </PopoverDescription>
                </PopoverHeader>
                <DateRangePicker dateRange={dateRange} onDateRangeSelect={setDateRange} bookedDates={bookedDates}>
                    <Button onClick={() => onOpenChange(false)}>Close</Button>
                </DateRangePicker>
            </PopoverContent>
        </Popover>
    );
}