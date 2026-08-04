import { Images, TrashIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface FileUploadProps {
    inputRef: React.RefObject<HTMLInputElement | null>;
    minFiles?: number;
    uploadedPhotos: File[];
    onChange: (files: File[]) => void;
    onRemove: (file: File) => void;
    onDrop: (files: File[]) => void;
}


export const MediaUpload = ({ inputRef, minFiles = 1, uploadedPhotos, onChange, onRemove, onDrop }: FileUploadProps) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        onChange(files);
    }

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const droppedFiles = Array.from(e.dataTransfer.files);

        onDrop(droppedFiles);
        setIsDragging(false);
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    }

    const handlePhotoRemove = (file: File) => {
        onRemove(file);

        if (inputRef.current) {
            const dt = new DataTransfer();

            uploadedPhotos
                .filter((f) => f !== file)
                .forEach((f) => dt.items.add(f));

            inputRef.current.files = dt.files;
        }
    }

    return (
        <>
            <div
                className={cn("mt-4 flex flex-col gap-3 justify-center items-center border-2 border-dashed rounded-md min-h-60 h-fit",
                    isDragging && "border-primary bg-muted-foreground/10",
                    uploadedPhotos.length > 0 && "border-none"
                )}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={() => setIsDragging(true)}
                onDragLeave={() => setIsDragging(false)}
            >
                {uploadedPhotos.length === 0 ? (
                    <>
                        <Images size={50} strokeWidth="1.5" />
                        <p className="text-xl font-semibold">Drag and drop</p>
                        <p>or browse for photos</p>
                        <Button className="p-5 px-8" onClick={() => inputRef.current?.click()}>
                            Browse
                        </Button>
                    </>
                ) : (
                    <div className="grid grid-cols-2 gap-4 h-full">
                        {uploadedPhotos.map((photo, index) => (
                            <div className="relative" key={`${photo.name}`}>
                                <Image
                                    src={URL.createObjectURL(photo)}
                                    alt={`Preview ${index}`}
                                    width={252}
                                    height={252}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    draggable={false}
                                    className="object-cover h-full rounded-md max-h-[252px]"
                                />
                                <Button size="icon-lg" className="absolute top-2 right-2 rounded-full" onClick={() => handlePhotoRemove(photo)}>
                                    <TrashIcon />
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <input
                ref={inputRef}
                type="file"
                min={minFiles}
                name="photos-upload"
                onChange={handleChange}
                multiple accept="image/*"
                className="hidden"
            />
        </>
    );
}