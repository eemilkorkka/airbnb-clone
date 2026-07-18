import { DateRangePicker } from "@/components/Reservation/ReservationCalendar/DateRangePicker";
import { DateRange } from "react-day-picker";

interface DatesProps {
    dateRange: DateRange | undefined;
    onDateRangeSelect: (range: DateRange | undefined) => void;
}

export const Dates = ({ dateRange, onDateRangeSelect }: DatesProps) => {
    return (
        <div className="p-4">
            <DateRangePicker
                dateRange={dateRange}
                onDateRangeSelect={onDateRangeSelect}
            />
        </div>
    );
}