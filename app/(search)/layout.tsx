import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";

export default function SearchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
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