import { PhotoGridSkeleton } from "@/components/Listing/PhotoGrid/PhotoGrid";

export default function Loading() {
    return (
        <div>
            <div className="h-8 w-130 bg-muted-foreground/10 rounded-md"></div>
            <div className="mt-6">
                <PhotoGridSkeleton />
            </div>
            <div className="flex justify-between mt-8">
                <div className="space-y-2">
                    <div className="h-8 w-100 bg-muted-foreground/10 rounded-md"></div>
                    <div className="h-6 w-90 bg-muted-foreground/10 rounded-md"></div>
                </div>
                <div className="space-y-4">
                    <div className="h-10 w-30 bg-muted-foreground/10"></div>
                    <div className="h-12 w-90 bg-muted-foreground/10"></div>
                </div>
            </div>
        </div>
    );
}