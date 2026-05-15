import { Header } from "@/components/Header/Header";
import Link from "next/link";

export default function HostingLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Header>
                <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-10">
                    <Link href="/">
                        Today
                    </Link>
                    <Link href="/calendar-router">
                        Calendar
                    </Link>
                    <Link href="/listings">
                        Listings
                    </Link>
                </div>
            </Header>
            <main>
                {children}
            </main>
        </div>
    );
}