import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchWrapper } from "@/components/Header/HeaderSearch/HeaderSearchWrapper";

export default function ListingLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Header className="relative">
                <HeaderSearchWrapper />
            </Header>
            <main className="md:py-10 md:px-12">
                {children}
            </main>
            <Footer />
        </div>
    ); 
}