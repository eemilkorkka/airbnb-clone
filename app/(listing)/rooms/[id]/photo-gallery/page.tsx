import { getPhotosByListingId } from "@/api/listings";
import { Button } from "@/components/ui/button";
import { Photo } from "@/types/Listing";
import Image from "next/image";
import { ArrowLeft } from 'lucide-react';
import Link from "next/link";

export default async function PhotoGalleryPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: Photo[] = await getPhotosByListingId(id);

    return (
        <div className="space-y-6 max-w-6xl w-full mx-auto">
            <div className="flex gap-4 items-center">
                <Link href={`/rooms/${id}`}>
                    <Button className="rounded-full size-8" variant="ghost">
                        <ArrowLeft />
                    </Button>
                </Link>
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
        </div>
    );
}