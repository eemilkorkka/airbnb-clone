import { Listing } from "@/components/Listing/Listing";
import { getListings } from "@/api/listings";
import { CarouselItem } from "@/components/ui/carousel";
import { ListingsRow } from "@/components/Listing/ListingsRow";

export default async function Home() {
  const listings = await getListings();

  return (
    <div className="py-12 px-4 md:px-8 lg:px-12 max-w-[1800px] mx-auto">
      <div className="space-y-4">
        <ListingsRow title="Available for similar dates">
          {listings.map((listing) => (
            <CarouselItem key={`${listing.id}`} className="basis-1/2 md:basis-1/4 lg:basis-1/5 xl:basis-1/7">
              <Listing listing={listing} rating="4.76" />
            </CarouselItem>
          ))}
        </ListingsRow>
      </div>
    </div >
  );
}
