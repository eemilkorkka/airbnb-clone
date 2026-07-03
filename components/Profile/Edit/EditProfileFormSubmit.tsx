import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInView } from "react-intersection-observer";

export const EditProfileFormSubmit = () => {
    const { ref, inView } = useInView();

    return (
        <>
            <div ref={ref} />
            <div className={cn("py-4 flex justify-center sticky bottom-0", !inView && "border border-top fixed w-full left-0 px-0 xl:px-25 bg-white")}>
                <div className={cn("flex justify-end w-full pr-8 md:pr-0", !inView && "md:w-3/4")}>
                    <Button type="submit" className={cn("py-5.5 px-8")}>
                        Done
                    </Button>
                </div>
            </div>
        </>
    );
}