import { Listing } from "@/components/Listing/Listing";
import { getListings } from "@/api/listings";
import test from "../../public/test.avif";

export default async function Home() {
  const listings = await getListings();

  return (
    <div className="py-12 px-35">
      <div className="flex">
        {listings.map((listing) => (
          <Listing
            key={listing.id}
            listing={listing}
            dates="Apr 23 - 25"
            rating="4.76"
          />
        ))}
      </div>
    </div>
  );
}
