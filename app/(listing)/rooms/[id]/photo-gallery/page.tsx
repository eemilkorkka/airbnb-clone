import { getPhotosByListingId } from "@/api/listings";
import Image from "next/image";
import { Photo } from "@/types/Photo";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";

export default async function PhotoGalleryPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: Photo[] = await getPhotosByListingId(id);

    return (
        <>
            <div className="flex gap-4 items-center">
                <ReturnBackButton href={`/rooms/${id}`} />
                <h1 className="text-2xl font-semibold">Listing photos</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {photos.map(photo => (
                    <div key={photo.id} className="relative aspect-square md:aspect-[4/3]">
                        <Image
                            src={photo.url}
                            alt="listing"
                            fill
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </>
    );
}