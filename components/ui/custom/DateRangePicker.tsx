import { Button } from "../button";
import { Calendar } from "../calendar"
import { Card, CardContent } from "../card"
import { DateRange } from "react-day-picker";

interface RangePickerProps {
    dateRange: DateRange | undefined;
    children?: React.ReactNode;
    onDateRangeSelect: (range: DateRange | undefined) => void;
}

export const DateRangePicker = ({ dateRange, children, onDateRangeSelect }: RangePickerProps) => {
    return (
        <Card className="mx-auto w-full p-0 m-0 ring-0">
            <CardContent className="p-0">
                <Calendar
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={onDateRangeSelect}
                    numberOfMonths={2}
                    disabled={(date) => date < new Date()}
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