import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeaderSearchWrapper } from "@/components/Header/HeaderSearch/HeaderSearchWrapper";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Header>
                <HeaderSearchWrapper />
            </Header>
            <main>
                {children}
            </main>
            <Footer />
        </div>
    );
}
