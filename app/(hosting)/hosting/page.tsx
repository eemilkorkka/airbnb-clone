import { Footer } from "@/components/Footer/Footer";
import book from "../../../public/book.png";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hosting() {
    return (
        <div>
            <div className="min-h-screen pt-35">
                <div className="max-w-sm flex flex-col gap-6 items-center mx-auto">
                    <Image src={book} alt="Book" width={260} height={260} />
                    <div className="space-y-2 max-w-xs">
                        <h1 className="text-center text-3xl font-semibold">You don't have <br /> any reservations</h1>
                        <p className="text-center text-xl text-muted-foreground">To get booked, you'll need to complete and publish your listing.</p>
                    </div>
                    <Link href="/become-a-host/about-your-place">
                        <Button variant="secondary" className="w-60 py-5">Create a listing</Button>
                    </Link>
                </div>
            </div>
            <Footer />
        </div>
    );
}