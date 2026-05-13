import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeaderSearch } from "@/components/Header/HeaderSearch/HeaderSearch";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Header>
                <HeaderSearch />
            </Header>
            <main>
                {children}
            </main>
            <Footer />
        </div>
    );
}
