import { cn } from "@/lib/utils";
import Image from "next/image";
import { GridItemPopover } from "./GridItemPopover";
import { startTransition } from "react";
import { deletePhoto } from "@/app/actions/listing/deletePhoto";
import { useParams } from "next/navigation";
import { toastError } from "@/lib/toast";
import { ListingPhoto } from "@/types/Photo";

interface DragHandlers {
    handleDragStart: (index: number) => (e: React.DragEvent<HTMLDivElement>) => void;
    handleDragOver: (index: number) => (e: React.DragEvent<HTMLDivElement>) => void;
    handleDrop: (targetIndex: number) => (e: React.DragEvent<HTMLDivElement>) => void;
    dragIndex: number | null;
    setDragIndex: (index: number | null) => void;
    dragOverIndex: number | null;
    setDragOverIndex: (index: number | null) => void;
}

interface PhotosGridItemProps {
    src: string;
    index: number;
    isCover?: boolean;
    dragHandlers: DragHandlers;
    existingPhotos: ListingPhoto[];
    setExistingPhotos: React.Dispatch<React.SetStateAction<ListingPhoto[]>>;
}

export const PhotosGridItem = ({
    src,
    index,
    isCover,
    dragHandlers,
    existingPhotos,
    setExistingPhotos
}: PhotosGridItemProps) => {
    const params = useParams();

    const {
        handleDragStart,
        handleDragOver, 
        handleDrop,
        dragIndex,
        setDragIndex,
        dragOverIndex,
        setDragOverIndex
    } = dragHandlers;

    const handleMoveBackward = () => {
        if (index === 0) {
            setExistingPhotos((currentPhotos) => {
                const nextPhotos = [...currentPhotos];
                const movedPhoto = nextPhotos.shift();
                if (movedPhoto) {
                    nextPhotos.push(movedPhoto);
                }
                return nextPhotos;
            });
        } else {
            setExistingPhotos((currentPhotos) => {
                const nextPhotos = [...currentPhotos];
                [nextPhotos[index - 1], nextPhotos[index]] = [nextPhotos[index], nextPhotos[index - 1]];
                return nextPhotos;
            });
        }
    }

    const handleMoveForward = () => {
        if (index === existingPhotos.length - 1) {
            setExistingPhotos((currentPhotos) => {
                const nextPhotos = [...currentPhotos];
                const movedPhoto = nextPhotos.pop();
                if (movedPhoto) {
                    nextPhotos.unshift(movedPhoto);
                }
                return nextPhotos;
            });
        } else {
            setExistingPhotos((currentPhotos) => {
                const nextPhotos = [...currentPhotos];
                [nextPhotos[index + 1], nextPhotos[index]] = [nextPhotos[index], nextPhotos[index + 1]];
                return nextPhotos;
            });
        }
    }

    const handleMakeCoverPhoto = () => {
        setExistingPhotos((currentPhotos) => {
            const nextPhotos = [...currentPhotos];
            [nextPhotos[0], nextPhotos[index]] = [nextPhotos[index], nextPhotos[0]];
            return nextPhotos;
        })
    }

    const handleDelete = () => {
        const previousPhotos = existingPhotos;
        setExistingPhotos((current) => current.filter((p) => p.url !== src));

        startTransition(async () => {
            const result = await deletePhoto(params.id as string, src);

            if (result?.error) {
                toastError(result.error);
                setExistingPhotos(previousPhotos);
            }
        });
    }

    return (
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
                className="object-cover pointer-events-none"
            />
            <GridItemPopover
                src={src}
                onMoveBackward={handleMoveBackward}
                onMoveForward={handleMoveForward}
                onMakeCoverPhoto={handleMakeCoverPhoto}
                onDelete={handleDelete}
            />
            {isCover && (
                <div className="absolute top-4 left-4 bg-background text-foreground px-2 py-1 rounded-sm font-semibold">Cover Photo</div>
            )}
        </div>
    );
}