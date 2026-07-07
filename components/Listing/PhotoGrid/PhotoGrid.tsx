import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Images } from "lucide-react";
import { Photo } from "@/types/Photo";
import { PreviewImageBlur } from "./PreviewImageBlur";

interface PhotoGridProps {
    photos: Photo[];
}

export const PhotoGrid = ({ photos }: PhotoGridProps) => {
    return (
        <div id="photos-section" className="relative md:grid grid-cols-2 gap-2 md:rounded-2xl overflow-hidden md:min-h-100">
            <div className="relative aspect-square md:aspect-[4/3]">
                <PreviewImageBlur
                    id={photos[0].listingId}
                    src={photos.find(photo => photo.isCover)?.url ?? ""}
                    className="md:min-h-100"
                />
            </div>
            <div className="hidden md:grid h-full grid-cols-2 grid-rows-2 gap-2">
                {photos
                    .filter(photo => !photo.isCover)
                    .slice(0, 4)
                    .map(photo => (
                        <div key={photo.id} className="relative h-full w-full overflow-hidden">
                            <PreviewImageBlur id={photo.listingId} src={photo.url} />
                        </div>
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