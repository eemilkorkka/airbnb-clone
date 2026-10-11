import { Header } from "@/components/Header/Header";
import { Suspense } from "react";

export default function WishlistDetailsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div>
            <Suspense fallback={null}>
                <Header />
            </Suspense>
            <main>
                {children}
            </main>
        </div>
    );
}