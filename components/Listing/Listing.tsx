import Image from "next/image";
import { Star } from 'lucide-react';
import Link from "next/link";

type Host = "Individual host" | "Business host";

interface ListingProps {
    image: string;
    title: string;
    dates: string;
    host: Host;
    price: string;
    rating: string;
}

export const Listing = ({ image, title, dates, host, price, rating }: ListingProps) => {
    return (
        <Link href="/">
            <div className="space-y-2">
                <Image
                    src={image}
                    width={230}
                    height={230}
                    alt="listing"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="rounded-3xl aspect-square object-cover"
                />
                <div>
                    <div className="font-medium text-sm">{title}</div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <span>{dates}</span>
                        <span>&middot;</span>
                        <span>{host}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <span>€ {price} total</span>
                        <span>&middot;</span>
                        <span className="flex items-center gap-1"><Star size="12" className="fill-zinc-500" /> {rating}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}