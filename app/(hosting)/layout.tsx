import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";

export default function HostingLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="sm:mt-25">
			<Header>
				<HostingNav />
			</Header>
			<main>{children}</main>
			<Footer />
		</div>
	);
}
