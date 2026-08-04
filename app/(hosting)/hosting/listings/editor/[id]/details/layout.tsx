import { LeftSidebar } from "@/components/Listing/Editor/LeftSidebar";

export default async function ListingEditorLayout({
    children,
    params
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}>) {
    const { id } = await params;

    return (
        <div className="flex">
            <LeftSidebar id={id} />
            <section className="max-w-3xl mx-auto py-12 w-full">
                {children}
            </section>
        </div>
    );
}