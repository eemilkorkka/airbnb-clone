import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Images } from "lucide-react";
import { ListingPhoto } from "@/types/Photo";
import { PreviewImageBlur } from "./PreviewImageBlur";

interface PhotoGridProps {
    photos: ListingPhoto[];
}

export const PhotoGrid = ({ photos }: PhotoGridProps) => {
    const coverPhoto = photos.find(photo => photo.isCover);

    return (
        <div id="photos-section" className="relative md:grid grid-cols-2 gap-2 md:rounded-xl overflow-hidden">
            <Link href={`/rooms/${coverPhoto?.listingId}/photo-gallery`} key={coverPhoto?.id}>
                <div className="relative aspect-square md:aspect-[5/4]">
                    <PreviewImageBlur
                        src={coverPhoto?.url ?? ""}
                    />
                </div>
            </Link>
            <div className="hidden md:grid h-full grid-cols-2 grid-rows-2 gap-2">
                {photos
                    .filter(photo => !photo.isCover)
                    .slice(0, 4)
                    .map(photo => (
                        <Link href={`/rooms/${photo.listingId}/photo-gallery`} key={photo.id}>
                            <div className="relative h-full w-full overflow-hidden">
                                <PreviewImageBlur src={photo.url} />
                            </div>
                        </Link>
                    ))}
            </div>
            <Link href={`/rooms/${photos[0].listingId}/photo-gallery`} className="absolute bottom-4 right-4">
                <Button variant="secondary" className="hover:bg-background">
                    <Images />
                    Show all photos
                </Button>
            </Link>
        </div>
    );
}

export const PhotoGridSkeleton = () => {
    return (
        <div id="photos-section" className="relative md:grid grid-cols-2 gap-2 md:rounded-xl overflow-hidden">
            <div className="relative aspect-square md:aspect-[5/4] bg-muted-foreground/10"></div>
            <div className="hidden md:grid h-full grid-cols-2 grid-rows-2 gap-2">
                {[...Array(4)].map((_, index) => (
                    <div key={index} className="relative h-full w-full bg-muted-foreground/10"></div>
                ))}
            </div>
        </div>
    );
}