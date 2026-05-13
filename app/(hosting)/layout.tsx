import { Header } from "@/components/Header/Header";

export default function HostingLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <Header>
                <div>yes</div>
            </Header>
            <main>
                {children}
            </main>
        </div>
    );
}