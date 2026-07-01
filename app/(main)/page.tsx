import { Listing } from "@/components/Listing/Listing";
import { getListings } from "@/api/listings";
import { getOwnWishlists } from "@/api/wishlists";
import { getSession } from "@/lib/session";

export default async function Home() {
  const session = await getSession();
  const listings = getListings();
  const wishlists = getOwnWishlists(session?.access_token || "");

  const [listingsData, wishlistsData] = await Promise.all([listings, wishlists]);

  return (
    <div className="py-12 px-35">
      <div className="flex">
        {listingsData.map((listing) => (
          <Listing
            key={listing.id}
            listing={listing}
            rating="4.76"
            wishlists={wishlistsData}
          />
        ))}
      </div>
    </div>
  );
}
