import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchWrapper } from "@/components/Header/HeaderSearch/HeaderSearchWrapper";
import { ListingReservationProvider } from "@/context/ListingReservationContext";

export default function ListingLayout({
    children,
    modal
}: Readonly<{
    children: React.ReactNode;
    modal: React.ReactNode;
}>) {
    return (
        <ListingReservationProvider>
            <Header className="relative">
                <HeaderSearchWrapper />
            </Header>
            <main className="p-4 md:py-10 md:px-12">
                {children}
                {modal}
            </main>
            <Footer />
        </ListingReservationProvider>
    );
}