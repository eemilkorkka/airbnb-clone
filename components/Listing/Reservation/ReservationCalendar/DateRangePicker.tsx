"use client";

import { Button } from "../../../ui/button";
import { Calendar } from "../../../ui/calendar"
import { Card, CardContent } from "../../../ui/card"
import { startOfDay, startOfToday } from "date-fns";
import { DateRange } from "react-day-picker";
import { useWindowSize } from "@uidotdev/usehooks";

interface RangePickerProps {
    dateRange: DateRange | undefined;
    children?: React.ReactNode;
    bookedDates: { checkIn: Date; checkOut: Date }[];
    numberOfMonths?: number;
    onDateRangeSelect: (range: DateRange | undefined) => void;
}

export const DateRangePicker = ({ dateRange, children, bookedDates, numberOfMonths = 1, onDateRangeSelect }: RangePickerProps) => {
    const size = useWindowSize();
    const useSingleMonth = size.width === null || size.width < 1088;

    return (
        <Card className="w-full p-0 m-0 ring-0">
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

                        return bookedDates.some((bookedDate) => {
                            const checkIn = startOfDay(new Date(bookedDate.checkIn));
                            const checkOut = startOfDay(new Date(bookedDate.checkOut));

                            return date < startOfToday() || currentDay >= checkIn && currentDay <= checkOut;
                        });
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