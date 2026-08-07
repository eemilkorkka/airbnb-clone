import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";
import { DetailsPageWrapper } from "@/components/Listing/Editor/DetailsPageWrapper";
import { LeftSidebar } from "@/components/Listing/Editor/LeftSidebar";

export default async function DetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    return (
        <DetailsPageWrapper>
            <div>
                <Header>
                    <HostingNav />
                </Header>
                <div className="flex h-[calc(100vh-100px)] overflow-hidden">
                    <section className="w-full overflow-y-auto">
                        <LeftSidebar id={id} />
                    </section>
                </div>
            </div>
        </DetailsPageWrapper>
    );
}