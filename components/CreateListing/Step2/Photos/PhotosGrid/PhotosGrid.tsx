import { useState } from "react";
import { PhotosGridItem } from "./PhotosGridItem";
import { ListingPhoto } from "@/types/Photo";

interface PhotosGridProps {
    photos: ListingPhoto[];
    setExistingPhotos: React.Dispatch<React.SetStateAction<ListingPhoto[]>>;
}

export const PhotosGrid = ({ photos, setExistingPhotos }: PhotosGridProps) => {
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

    const swapPhotos = (fromIndex: number, toIndex: number) => {
        if (fromIndex === toIndex) return;

        setExistingPhotos((currentPhotos) => {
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

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {photos.map((photo, index) => (
                <PhotosGridItem
                    key={photo.url}
                    src={photo.url}
                    index={index}
                    isCover={index === 0}
                    existingPhotos={photos}
                    setExistingPhotos={setExistingPhotos}
                    dragHandlers={{
                        handleDragStart,
                        handleDragOver,
                        handleDrop,
                        dragIndex,
                        setDragIndex,
                        dragOverIndex,
                        setDragOverIndex
                    }}
                />
            ))}
            <input type="hidden" name="photos" defaultValue={photos.map(p => p.url).join("&")} />
        </div>
    );
}