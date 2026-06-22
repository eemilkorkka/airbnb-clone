import { Photo } from "@/types/Listing";
import Image from "next/image";

export const PhotoGrid = ({ photos }: { photos: Photo[] }) => {
    return (
        <div className="md:grid grid-cols-2 gap-2 md:rounded-2xl overflow-hidden md:min-h-100">
            <div className="relative aspect-square md:aspect-[4/3]">
                <Image
                    src={photos.find(photo => photo.isCover)?.url ?? "/placeholder.png"}
                    fill
                    alt="listing"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover md:min-h-100"
                />
            </div>
            <div className="hidden md:grid h-full grid-cols-2 grid-rows-2 gap-2">
                {photos
                    .filter(photo => !photo.isCover)
                    .map(photo => (
                        <div key={photo.id} className="relative h-full w-full overflow-hidden">
                            <Image
                                src={photo.url}
                                fill
                                alt="listing"
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover"
                            />
                        </div>
                    ))}
            </div>
        </div>
    )
}