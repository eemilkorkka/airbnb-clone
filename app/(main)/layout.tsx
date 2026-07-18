import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Header>
                <HeaderSearchContainer />
            </Header>
            <main>
                {children}
            </main>
            <Footer />
        </div>
    );
}
