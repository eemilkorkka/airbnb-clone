import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchWrapper } from "@/components/Header/HeaderSearch/HeaderSearchWrapper";

export default function ListingLayout({
    children,
    modal
}: Readonly<{
    children: React.ReactNode;
    modal: React.ReactNode;
}>) {
    return (
        <div>
            <Header className="relative">
                <HeaderSearchWrapper />
            </Header>
            <main className="md:py-10 md:px-12">
                <div className="space-y-6 max-w-6xl w-full mx-auto">
                    {children}
                    {modal}
                </div>
            </main>
            <Footer className="pb-30" />
        </div>
    );
}