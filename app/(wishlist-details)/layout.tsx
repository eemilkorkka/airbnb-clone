import { Header } from "@/components/Header/Header";

export default function WishlistDetailsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div>
            <Header />
            <main>
                {children}
            </main>
        </div>
    );
}