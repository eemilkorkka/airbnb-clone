"use client";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import camera from "../../../public/camera.avif";
import { AddPhotos } from "@/components/CreateListing/Step2/Photos/AddPhotos";
import { useCreateListing } from "@/context/CreateListingContext";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Photos = () => {
    const { selectedPhotos, setSelectedPhotos } = useCreateListing();
    const [dragIndex, setDragIndex] = useState<number | null>(null);

    const swapPhotos = (fromIndex: number, toIndex: number) => {
        if (fromIndex === toIndex) return;

        setSelectedPhotos((currentPhotos) => {
            const nextPhotos = [...currentPhotos];
            [nextPhotos[fromIndex], nextPhotos[toIndex]] = [nextPhotos[toIndex], nextPhotos[fromIndex]];
            return nextPhotos;
        });
    };
    
    const handleDragStart = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData("text/plain", String(index));
        setDragIndex(index);
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    }

    const handleDrop = (targetIndex: number) => (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const transferredIndex = Number.parseInt(e.dataTransfer.getData("text/plain"), 10);
        const sourceIndex = dragIndex ?? transferredIndex;

        if (!Number.isNaN(sourceIndex)) {
            swapPhotos(sourceIndex, targetIndex);
        }

        setDragIndex(null);
    }

    const renderPhoto = (photo: File, index: number, isCover = false) => (
        <div
            key={`${photo.name}-${photo.lastModified}-${index}`}
            draggable
            onDragStart={handleDragStart(index)}
            onDragOver={handleDragOver}
            onDrop={handleDrop(index)}
            className={cn(`relative aspect-[3/2] w-full overflow-hidden rounded-lg`, isCover ? "col-span-2" : "bg-muted-foreground/10")}
        >
            <Image
                src={URL.createObjectURL(photo)}
                alt={`Selected photo ${index + 1}`}
                sizes="(max-width: 768px) 100vw, 33vw"
                fill
                className={isCover ? "object-cover" : "object-cover md:object-contain"}
            />
            {isCover && (
                <div className="absolute top-4 left-4 bg-background text-foreground px-2 py-1 rounded-sm font-semibold">Cover Photo</div>
            )}
        </div>
    );

    return selectedPhotos.length === 0 ? (
        <Card className="border-2 border-dashed ring-0 justify-center h-140 mt-8 bg-muted-foreground/5">
            <CardContent className="flex flex-col justify-center items-center">
                <Image src={camera} alt="Camera" width={200} height={200} />
                <AddPhotos uploadAction={() => {}} />
            </CardContent>
        </Card>
    ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {selectedPhotos.map((photo, index) => renderPhoto(photo, index, index === 0))}
        </div>
    );
}