import { Logo } from "@/components/Header/Logo";
import Link from "next/link";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function BookingConfirmationLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex flex-col justify-between min-h-screen">
            <header className="p-6 border-b">
                <Logo />
            </header>
            <main className="p-4 md:py-10 md:px-12">
                {children}
            </main>
            <footer className="p-6 px-12 border-t bg-neutral-50">
                <div className="flex items-center gap-2">
                    <Link href="#">Privacy</Link>
                    <span>·</span>
                    <Link href="#">Terms</Link>
                    <span>·</span>
                    <Link href="#">Your privacy choices</Link>
                </div>
            </footer>
        </div>
    );
}