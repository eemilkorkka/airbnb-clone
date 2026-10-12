import { getOwnWishlists } from "@/api/wishlists";
import { WishlistCard } from "@/components/Wishlist/WishlistCard";
import { requireUser } from "@/lib/claims";
import { getSession } from "@/lib/session";
import Link from "next/link";
import { Suspense } from "react";

export default async function WishlistsPage() {
	return (
		<div className="max-w-[1800px] mx-auto py-12">
			<div className="space-y-8">
				<h1 className="text-3xl font-semibold">Wishlists</h1>
				<Suspense fallback={null}>
					<AuthenticatedWishlists />
				</Suspense>
			</div>
		</div>
	);
}

async function AuthenticatedWishlists() {
	await requireUser();
	const session = await getSession();
	const wishlists = await getOwnWishlists(session?.access_token ?? "");

	return (
		<div className="flex gap-4">
			{wishlists?.map((wishlist) => (
				<Link
					key={wishlist.id}
					href={`/wishlists/${wishlist.id}`}
					className="inline-block w-full max-w-75"
				>
					<WishlistCard wishlist={wishlist} />
				</Link>
			))}
		</div>
	);
}
