import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";
import { LeftSidebar } from "@/components/Listing/Editor/LeftSidebar";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        template: '%s - Listing Editor - Airbnb Clone',
        default: 'Photo tour',
    }
}

export default async function ListingEditorLayout({
    children,
    params
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}>) {
    const { id } = await params;

    return (
        <>
            <Header>
                <HostingNav />
            </Header>
            <div className="flex h-[calc(100vh-100px)] overflow-hidden">
                <div className="hidden lg:flex">
                    <LeftSidebar id={id} />
                </div>
                <section className="w-full overflow-y-auto pt-12">
                    {children}
                </section>
            </div>
        </>
    );
}