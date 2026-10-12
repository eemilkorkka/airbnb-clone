import book from "../../../public/airbnb/book.png";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import createListing from "@/app/actions/become-a-host/createListing";
import { requireUser } from "@/lib/claims";
import { Suspense } from "react";

export default function Hosting() {
	return (
		<div>
			<div className="min-h-screen pt-35">
				<div className="max-w-sm flex flex-col gap-6 items-center mx-auto">
					<Suspense fallback={null}>
						<AuthenticatedHosting />
					</Suspense>
				</div>
			</div>
		</div>
	);
}

async function AuthenticatedHosting() {
	await requireUser();

	return (
		<>
			<Image src={book} alt="Book" width={260} height={260} />
			<div className="space-y-2 max-w-xs">
				<h2 className="text-center text-3xl font-semibold">
					You don&apos;t have <br /> any reservations
				</h2>
				<p className="text-center text-xl text-muted-foreground">
					To get booked, you&apos;ll need to complete and publish your
					listing.
				</p>
			</div>
			<form action={createListing}>
				<Button type="submit" variant="secondary" className="w-60 py-5">
					Complete your listing
				</Button>
			</form>
		</>
	);
}
