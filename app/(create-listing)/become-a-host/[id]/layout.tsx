import Image from "next/image";
import airBnbSymbol from "../../../../public/airbnb-symbol-black.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getListingById } from "@/api/listings";
import CreateListingProvider from "@/context/CreateListingContext";
import { Metadata } from "next";
import { BottomNavigation } from "@/components/CreateListing/BottomNavigation";
import { fileFromUrl } from "@/lib/utils";

export const metadata: Metadata = {
    title: {
        template: "%s - Airbnb Clone",
        default: "Airbnb Clone",
    },
}

export default async function CreateListingLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
    const { id } = await params;
    const listingPromise = getListingById(id);
    const photosPromise = listingPromise.then(listing => Promise.all(
        listing.photos.map(photo => fileFromUrl(photo.url, `photo-${photo.id}.jpg`))
    ));

    return (
        <div className="min-h-screen flex flex-col justify-between">
            <header className="flex justify-between px-10 py-6">
                <Link href="/">
                    <Image
                        src={airBnbSymbol}
                        alt="Airbnb Symbol"
                        width={35}
                        height={35}
                    />
                </Link>
                <Link href="/">
                    <Button variant="outline" className="rounded-full px-4 py-4.5 hover:bg-transparent hover:border-primary">Exit to home</Button>
                </Link>
            </header>
            <CreateListingProvider listingPromise={listingPromise} photosPromise={photosPromise}>
                <div className="flex-1 px-8 md:px-20 flex flex-col items-center justify-center pb-40">
                    {children}
                </div>
                <BottomNavigation />
            </CreateListingProvider>
        </div>
    );
}