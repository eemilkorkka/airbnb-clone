import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export const SaveChanges = ({ pending }: { pending: boolean }) => {
    return (
        <div className="absolute bottom-0 flex items-center border-t p-6 bg-background w-full">
            <Button disabled={pending} type="submit" className="py-5 px-6 ml-auto">
                {pending ? <Spinner /> : "Save"}
            </Button>
        </div>
    );
}