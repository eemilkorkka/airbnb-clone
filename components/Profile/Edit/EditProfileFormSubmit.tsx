import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export const EditProfileFormSubmit = () => {
    const sentinelRef = useRef<HTMLDivElement>(null);
    const [isStuck, setIsStuck] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsStuck(!entry.isIntersecting);
        });

        if (sentinelRef.current) observer.observe(sentinelRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div ref={sentinelRef} />
            <div className={cn("py-4 flex justify-center sticky bottom-0", isStuck && "border border-top fixed w-full left-0 px-0 xl:px-25 bg-white")}>
                <div className={cn("flex justify-end w-full pr-8 md:pr-0", isStuck && "md:w-3/4")}>
                    <Button type="submit" className={cn("py-5.5 px-8")}>
                        Done
                    </Button>
                </div>
            </div>
        </>
    );
}