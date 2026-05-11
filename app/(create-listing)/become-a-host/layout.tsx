import Image from "next/image";
import airBnbSymbol from "../../../public/airbnb-symbol-black.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BottomNavigation } from "@/components/CreateListing/BottomNavigation";
import CreateListingProvider from "@/context/CreateListingContext";

export default function CreateListingLayout({ children }: { children: React.ReactNode }) {
    return (
        <CreateListingProvider>
            <div>
                <header className="flex justify-between px-10 py-6">
                    <Link href="/">
                        <Image
                            src={airBnbSymbol}
                            alt="Airbnb Symbol"
                            width={35}
                            height={35}
                        />
                    </Link>
                    <Button variant="outline" className="rounded-full px-4 py-4.5 hover:bg-transparent hover:border-black">Exit to home</Button>
                </header>
                <div className="px-8 md:px-20 flex flex-col items-center pb-40">
                    {children}
                </div>
                <BottomNavigation />
            </div>
        </CreateListingProvider>
    );
}