import { cn } from "@/lib/utils";
import Image from "next/image";
import { getPlaiceholder } from "plaiceholder";

interface PreviewImageBlurProps {
    src: string;
    className?: string;
}

export const PreviewImageBlur = async ({ src, className }: PreviewImageBlurProps) => {
    const buffer = await fetch(src).then((res) => res.arrayBuffer());
    const { base64 } = await getPlaiceholder(Buffer.from(buffer));

    return (
        <Image
            src={src}
            fill
            alt="Listing photo"
            sizes="(max-width: 768px) 100vw, 50vw"
            placeholder="blur"
            className={cn("object-cover hover:brightness-90", className)}
            blurDataURL={base64}
            loading="eager"
            fetchPriority="high"
        />
    );
}