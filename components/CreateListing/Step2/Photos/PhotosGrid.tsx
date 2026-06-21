import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { uploadPhotosInitialState } from "@/types/Listing";

export const PhotosGrid = ({ uploadState }: { uploadState?: typeof uploadPhotosInitialState }) => {
    const [selectedPhotos, setSelectedPhotos] = useState(uploadState?.photoUrls ?? []);
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

    const swapPhotos = (fromIndex: number, toIndex: number) => {
        if (fromIndex === toIndex) return;

        setSelectedPhotos((currentPhotos) => {
            const nextPhotos = [...currentPhotos];
            [nextPhotos[fromIndex], nextPhotos[toIndex]] = [nextPhotos[toIndex], nextPhotos[fromIndex]];
            return nextPhotos;
        });
    }

    const handleDragStart = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData("text/plain", String(index));
        setDragIndex(index);
    }

    const handleDragOver = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragOverIndex(index);
    }

    const handleDrop = (targetIndex: number) => (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        const transferredIndex = Number.parseInt(e.dataTransfer.getData("text/plain"), 10);
        const sourceIndex = dragIndex ?? transferredIndex;

        if (!Number.isNaN(sourceIndex)) {
            swapPhotos(sourceIndex, targetIndex);
        }

        setDragIndex(null);
        setDragOverIndex(null);
    }

    const renderPhoto = (src: string, index: number, isCover = false) => (
        <div
            key={src}
            draggable
            onDragStart={handleDragStart(index)}
            onDragEnd={() => setDragIndex(null)}
            onDragOver={handleDragOver(index)}
            onDragLeave={() => setDragOverIndex(null)}
            onDrop={handleDrop(index)}
            className={cn(`relative aspect-[3/2] w-full overflow-hidden rounded-lg`, isCover ? "col-span-2" : "bg-muted-foreground/10",
                dragIndex === index && "border border-primary",
                dragOverIndex !== dragIndex && dragOverIndex === index && "border-2 border-primary border-dashed"
            )}
        >
            <Image
                src={src}
                alt={`Selected photo ${index + 1}`}
                sizes="(max-width: 768px) 100vw, 33vw"
                fill
                className={cn(isCover ? "object-cover" : "object-cover md:object-contain", "pointer-events-none")}
            />
            {isCover && (
                <div className="absolute top-4 left-4 bg-background text-foreground px-2 py-1 rounded-sm font-semibold">Cover Photo</div>
            )}
        </div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {selectedPhotos.map((photo, index) => renderPhoto(photo, index, index === 0))}
            <input type="hidden" name="photos" defaultValue={selectedPhotos.join(",")} />
        </div>
    );
}