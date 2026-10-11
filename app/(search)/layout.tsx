import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";
import { Suspense } from "react";

export default function SearchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div>
            <Suspense fallback={null}>
                <Header>
                    <HeaderSearchContainer />
                </Header>
            </Suspense>
            <main>
                {children}
            </main>
            <Footer />
        </div>
    );
}