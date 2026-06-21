import { Listing } from "@/components/Listing/Listing";
import { getListings } from "@/api/listings";

export default async function Home() {
  const listings = await getListings();

  return (
    <div className="py-10 px-12">
      {listings.map((listing) => (
        <Listing
          key={listing.id}
          listing={listing}
          dates="Apr 23 - 25"
          host="Individual host"
          rating="4.76"
        />
      ))}
    </div>
  );
}
