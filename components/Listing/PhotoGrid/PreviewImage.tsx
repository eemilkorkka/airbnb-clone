import Image from "next/image";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PreviewImageProps {
    id: string;
    src: string;
    className?: string;
}

export const PreviewImage = ({ id, src, className }: PreviewImageProps) => {
    return (
        <Link href={`/rooms/${id}/photo-gallery`}>
            <Image
                src={src}
                fill
                alt="Listing photo"
                sizes="(max-width: 768px) 100vw, 50vw"
                className={cn("object-cover md:min-h-100 hover:brightness-90", className)}
            />
        </Link>
    );
}