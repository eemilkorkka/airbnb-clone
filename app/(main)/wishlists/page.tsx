import { getOwnWishlists } from "@/api/wishlists";
import { WishlistCard } from "@/components/Wishlist/WishlistCard";
import { getSession } from "@/lib/session";
import { getUser } from "@/lib/user";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function WishlistsPage() {
    const user = await getUser();
    const session = await getSession();

    if (!user || !session) {
        redirect("/login")
    }

    if (!user.user_metadata.has_onboarded) {
        redirect("/onboarding");
    }

    const wishlists = await getOwnWishlists(session.access_token);

    return (
        <div className="max-w-[1600px] mx-auto py-12">
            <div className="space-y-8">
                <h1 className="text-3xl font-semibold">Wishlists</h1>
                {wishlists?.map((wishlist) => (
                    <Link key={wishlist.id} href={`/wishlists/${wishlist.id}`} className="inline-block w-fit">
                        <WishlistCard
                            wishlist={wishlist}
                            coverWidth={300}
                            coverHeight={300}
                        />
                    </Link>
                ))}
            </div>
        </div>
    );
}