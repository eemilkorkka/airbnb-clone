"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import Image from "next/image";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

import { useRouter } from "next/navigation";
import { Button } from "../../ui/button";
import { X } from "lucide-react";
import { ListingPhoto } from "@/types/Photo";

export const GalleryDialog = ({ photos }: { photos: ListingPhoto[] }) => {
    const router = useRouter();

    return (
        <Dialog open={true} onOpenChange={router.back}>
            <DialogContent className="!max-w-xl p-0 backdrop-blur rounded-lg overflow-hidden" showCloseButton={false}>
                <DialogHeader className="absolute top-4 right-4 z-50">
                    <Button className="rounded-full" size="icon" onClick={router.back}>
                        <X />
                    </Button>
                </DialogHeader>
                <Carousel>
                    <CarouselContent className="max-h-150">
                        {photos.map(photo => (
                            <CarouselItem key={photo.id}>
                                <Image
                                    src={photo.url}
                                    alt="Listing photo"
                                    width={800}
                                    height={600}
                                    className="w-full h-full object-cover"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4" size="lg" />
                    <CarouselNext className="right-4" size="lg" />
                </Carousel>
            </DialogContent>
        </Dialog>
    );
}