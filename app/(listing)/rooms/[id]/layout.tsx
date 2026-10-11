import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";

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
                <HeaderSearchContainer />
            </Header>
            <main className="md:py-10 md:px-12">
                <div className="space-y-6 max-w-6xl w-full mx-auto">
                    {children}
                    {modal}
                </div>
            </main>
            <Footer className="pb-20 md:pb-0" />
        </div>
    );
}