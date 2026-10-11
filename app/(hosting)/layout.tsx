import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { HostingNav } from "@/components/Hosting/HostingNav";
import { Suspense } from "react";

export default function HostingLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="sm:mt-25">
			<Suspense fallback={null}>
				<Header>
					<HostingNav />
				</Header>
			</Suspense>
			<main>{children}</main>
			<Footer />
		</div>
	);
}
