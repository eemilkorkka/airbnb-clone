import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HeaderSearchContainer } from "@/components/Header/HeaderSearch/HeaderSearchContainer";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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