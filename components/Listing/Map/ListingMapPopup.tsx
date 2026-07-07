import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Listing } from "@/types/Listing";
import Image from "next/image";

export const ListingMapPopup = ({ listing }: { listing: Listing }) => {
    return (
        <div className="relative">
            <Carousel>
                <CarouselContent className="relative m-0">
                    {listing.photos.map((photo) => (
                        <CarouselItem key={photo.id} className="h-50 p-0">
                            <Image
                                src={photo.url}
                                alt="Listing photo"
                                width={400}
                                height={300}
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="w-full h-full object-cover"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselNext className="right-4" />
                <CarouselPrevious className="left-4" />
            </Carousel>
            <div className="p-4">
                <p className="text-base">{listing.title}</p>
                <div className="text-muted-foreground text-base">
                    {listing.guests} guests · {listing.beds} beds · {listing.bathrooms} bathrooms
                </div>
            </div>
        </div>
    );
}