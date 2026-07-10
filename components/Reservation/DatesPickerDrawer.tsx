"use client";

import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";

import { ReservationButton } from "./ReservationButton";
import { ReservationDetails } from "./ReservationDetails";
import { DateRangePicker } from "./ReservationCalendar/DateRangePicker";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { X } from "lucide-react";
import { Separator } from "../ui/separator";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { useState } from "react";

export const DatesPickerDrawer = () => {
    const [open, setOpen] = useState(false);
    const searchParams = useSearchParams();
    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");

    const {
        dateRange,
        setDateRange,
        bookedDates,
        listingPrice,
        currency
    } = useListingReservationContext();

    const headerText = !checkInValue && !checkOutValue || checkInValue === checkOutValue ? "Add dates for prices" : `${currency}${listingPrice} total`;

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <ReservationButton className="w-full sm:w-auto" />
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader className="items-start py-0">
                    <DrawerClose className="mb-6">
                        <X className="text-muted-foreground size-6" />
                    </DrawerClose>
                    <ReservationDetails />
                </DrawerHeader>
                <Separator className="my-4" />
                <DateRangePicker
                    dateRange={dateRange}
                    onDateRangeSelect={setDateRange}
                    bookedDates={bookedDates}
                    numberOfMonths={1}
                    className="p-4 no-scrollbar overflow-y-auto"
                />
                <DrawerFooter className="p-6 border-t">
                    <div className="flex items-center justify-between">
                        <p className={cn("font-semibold", checkInValue && checkOutValue && checkInValue !== checkOutValue && "underline")}>{headerText}</p>
                        <Button
                            disabled={!checkInValue && !checkOutValue || checkInValue === checkOutValue}
                            onClick={() => setOpen(false)}
                            className="p-5 px-8"
                        >
                            Save
                        </Button>
                    </div>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}