import { Listing } from "@/components/Listing/Listing";
import { getListings } from "@/api/listings";

export default async function Home() {
  const listings = await getListings();

  return (
    <div className="py-12 max-w-[1600px] mx-auto">
      <div className="flex">
        {listings.map((listing) => (
          <Listing
            key={listing.id}
            listing={listing}
            rating="4.76"
          />
        ))}
      </div>
    </div>
  );
}
