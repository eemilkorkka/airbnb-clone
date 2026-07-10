"use client";

import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/useUser";
import { cn } from "@/lib/utils";
import { useParams, useRouter, useSearchParams } from "next/navigation";

interface ReservationButtonProps {
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    className?: string;
}

export const ReservationButton = ({ onClick, className }: ReservationButtonProps) => {
    const searchParams = useSearchParams();
    const params = useParams();
    const router = useRouter();
    const { data: user } = useUser();

    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");
    const adults = parseInt(searchParams.get("adults") as string) || 1;
    const children = parseInt(searchParams.get("children") as string) || 0;
    const infants = parseInt(searchParams.get("infants") as string) || 0;

    const handleButtonClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!user && checkInValue && checkOutValue) {
            router.push("/login");
            return;
        }

        if (!checkInValue || !checkOutValue || checkInValue === checkOutValue) {
            onClick?.(e);
        } else {
            router.push(`/book/stays/${params.id}?check-in=${checkInValue}&check-out=${checkOutValue}&adults=${adults}&children=${children}&infants=${infants}`);
        }
    }

    return (
        <Button
            className={cn("bg-airbnb rounded-full py-5.5 px-6 text-base", className)}
            onClick={handleButtonClick}
        >
            {checkInValue && checkOutValue && checkInValue !== checkOutValue ? "Reserve" : "Check availability"}
        </Button>
    );
}