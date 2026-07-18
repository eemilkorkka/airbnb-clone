"use client";

import { startOfDay, startOfToday } from "date-fns";
import { DateRange } from "react-day-picker";
import { useWindowSize } from "@uidotdev/usehooks";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMounted } from "@/hooks/useIsMounted";

interface RangePickerProps {
    dateRange: DateRange | undefined;
    children?: React.ReactNode;
    bookedDates?: { checkIn: Date; checkOut: Date }[];
    numberOfMonths?: number;
    className?: string;
    onDateRangeSelect: (range: DateRange | undefined) => void;
}

export const DateRangePicker = ({ dateRange, children, bookedDates, numberOfMonths = 1, className, onDateRangeSelect }: RangePickerProps) => {
    const size = useWindowSize();
    const mounted = useIsMounted();
    const useSingleMonth = mounted && size.width && size.width < 1088;

    return (
        <Card className={cn("w-full p-0 m-0 ring-0", className)}>
            <CardContent className="p-0">
                <Calendar
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={onDateRangeSelect}
                    showOutsideDays={false}
                    numberOfMonths={useSingleMonth ? numberOfMonths : 2}
                    disabled={(date) => {
                        const currentDay = startOfDay(date);

                        if (bookedDates) {

                            return bookedDates.some((bookedDate) => {
                                const checkIn = startOfDay(new Date(bookedDate.checkIn));
                                const checkOut = startOfDay(new Date(bookedDate.checkOut));

                                return date < startOfToday() || currentDay >= checkIn && currentDay <= checkOut;
                            });
                        } else {
                            return date < startOfToday();
                        }
                    }}
                    className="p-0 w-full"
                />
            </CardContent>
            <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => onDateRangeSelect(undefined)}>
                    Clear dates
                </Button>
                {children}
            </div>
        </Card>
    );
}