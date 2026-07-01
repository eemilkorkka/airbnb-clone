import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { getPlaiceholder } from "plaiceholder";

interface PreviewImageBlurProps {
    id: string;
    src: string;
    className?: string;
}

export const PreviewImageBlur = async ({ id, src, className }: PreviewImageBlurProps) => {
    const buffer = await fetch(src).then((res) => res.arrayBuffer());
    const { base64 } = await getPlaiceholder(Buffer.from(buffer));
    
    return (
        <Link href={`/rooms/${id}/photo-gallery`}>
            <Image
                src={src}
                fill
                alt="Listing photo"
                sizes="(max-width: 768px) 100vw, 50vw"
                placeholder="blur"
                className={cn("object-cover md:min-h-100 hover:brightness-90", className)}
                blurDataURL={base64}
            />
        </Link>
    );
}