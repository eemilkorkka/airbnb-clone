import Image from "next/image";
import airBnbSymbol from "../../../../public/airbnb/airbnb-symbol-black.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getListingById } from "@/api/listings";
import CreateListingProvider from "@/context/CreateListingContext";
import { BottomNavigation } from "@/components/CreateListing/BottomNavigation";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server-client";
import { getClaims } from "@/lib/claims";
import { ListingPhoto } from "@/types/Photo";

export default async function CreateListingLayout({
    children,
    params
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ id: string }>
}>) {
    const { id } = await params;
    const claimsData = await getClaims();
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const getUploadedPhotosFromStorage = async () => {
        const { data, error } = await supabase.storage
            .from("Airbnb")
            .list(`${claimsData?.claims.sub}/${id}`);

        if (error || !data) {
            console.error("Error listing photos:", error);
            return Promise.resolve([]);
        }

        return await Promise.all(
            data.filter((file) => file.name !== ".emptyFolderPlaceholder").map(async (file) => {
                const { data: publicUrlData } = supabase.storage
                    .from("Airbnb")
                    .getPublicUrl(`${claimsData?.claims.sub}/${id}/${file.name}`);

                return { url: publicUrlData.publicUrl, name: file.name };
            })
        );
    }

    const listingPromise = getListingById(id);
    const photosPromise = listingPromise.then(async (listing) => {
        if (!listing) return Promise.resolve([]);

        if (listing.photos.length > 0) {
            const allPhotos: (ListingPhoto | null)[] = [];

            listing.photos.map((photo) => (
                allPhotos.push({
                    url: photo.url,
                    name: photo.url.split("/").pop() ?? "",
                    isCover: photo.isCover,
                })
            ));

            const uploadedPhotos = await getUploadedPhotosFromStorage();

            allPhotos.push(...uploadedPhotos.filter((p) => !allPhotos.some((existing) => existing?.url === p.url)));

            return allPhotos;

        } else {
            return getUploadedPhotosFromStorage();
        }
    });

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