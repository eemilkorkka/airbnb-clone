"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";

import {
    Drawer,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";

import { useWindowSize } from "@uidotdev/usehooks";
import { useEffect, useState } from "react";

interface PriceDialogProps {
    title: string;
    basePrice?: number | null;
    price: number;
    currency: string;
    onChange: (value: number) => void;
    onPriceConverted?: (convertedPrice: number) => void;
}

export const SetPrice = ({ title, basePrice, price, currency, onChange, onPriceConverted }: PriceDialogProps) => {
    const size = useWindowSize();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!basePrice || !currency) return;

        const convertToCurrency = async (from: string, to: string, amount: number): Promise<number> => {
            const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
            const data = await response.json();

            if (!data.rates || !data.rates[to]) {
                throw new Error(`Unable to convert from ${from} to ${to}`);
            }

            const convertedAmount = parseFloat((amount * data.rates[to]).toFixed(2));
            return convertedAmount;
        }

        const setPrices = async () => {
            const convertedPrice = await convertToCurrency("USD", currency, basePrice);
            onPriceConverted?.(convertedPrice);
        }

        setPrices();
    }, [currency, basePrice]);

    const CardJSX = (
        <Card className="gap-2">
            <CardHeader>
                <CardTitle className="font-normal">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="font-semibold text-3xl">{price} {currency}</div>
            </CardContent>
        </Card>
    );

    const inputJSX = (
        <div className="flex gap-1 items-center justify-center">
            <span className="text-3xl font-semibold">{currency}</span>
            <input
                type="number"
                value={price.toString()}
                onChange={(e) => {
                    const newValue = Number(e.target.value);
                    onChange(newValue);
                }}
                className="font-semibold outline-none text-3xl appearance-none field-sizing-content"
            />
        </div>
    );

    if (size.width && size.width > 743) {
        return (
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger className="hover:cursor-pointer justify-start" nativeButton={false} render={
                    CardJSX
                }>
                </DialogTrigger>
                <DialogContent className="gap-14 ring-0">
                    <DialogHeader>
                        <DialogTitle className="mx-auto">
                            {title}
                        </DialogTitle>
                    </DialogHeader>
                    {inputJSX}
                    <DialogFooter className="!justify-start bg-transparent border-none">
                        <Button className="px-6 py-4.5" onClick={() => setOpen(false)}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger className="hover:cursor-pointer w-full" asChild>
                {CardJSX}
            </DrawerTrigger>
            <DrawerContent className="gap-6">
                <DrawerHeader>
                    <DrawerTitle>{title}</DrawerTitle>
                </DrawerHeader>
                {inputJSX}
                <DrawerFooter>
                    <Button className="px-6 py-4.5" onClick={() => setOpen(false)}>Done</Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}