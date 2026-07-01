import Image from "next/image";
import {getPlaiceholder} from "plaiceholder";

export const GalleryPhotoBlur = async ({ src }: { src: string }) => {
    const buffer = await fetch(src).then((res) => res.arrayBuffer());
    const { base64 } = await getPlaiceholder(Buffer.from(buffer));
    
    return (
        <Image
            src={src}
            alt="listing"
            fill
            className="w-full h-full object-cover"
            placeholder="blur"
            blurDataURL={base64}
        />
    )
}