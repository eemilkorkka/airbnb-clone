import { Images, TrashIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface FileUploadProps {
    inputRef: React.RefObject<HTMLInputElement | null>;
    selectedFiles: File[];
    minFiles?: number;
    onFileAdd: (files: File[]) => void;
    onFileRemove: (file: File) => void;
}

export const MediaUpload = ({ inputRef, selectedFiles, minFiles = 1, onFileAdd, onFileRemove }: FileUploadProps) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        onFileAdd(files);
    }

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const droppedFiles = Array.from(e.dataTransfer.files);
        onFileAdd(droppedFiles);
        setIsDragging(false);
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    }

    return (
        <>
            <div
                className={cn("mt-4 flex flex-col gap-3 justify-center items-center border-2 border-dashed rounded-md min-h-60 h-fit",
                    isDragging && "border-primary bg-muted-foreground/10",
                    selectedFiles.length > 0 && "border-none"
                )}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={() => setIsDragging(true)}
                onDragLeave={() => setIsDragging(false)}
            >
                {selectedFiles.length === 0 ? (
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
                        {selectedFiles.map((file, index) => (
                            <div className="relative" key={file.name}>
                                <Image
                                    key={file.lastModified}
                                    src={URL.createObjectURL(file)}
                                    alt={`Preview ${index}`}
                                    width={252}
                                    height={252}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover h-full rounded-md max-h-[252px]"
                                />
                                <Button size="icon-lg" className="absolute top-2 right-2 rounded-full" onClick={() => onFileRemove(file)}>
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