import { FooterSection } from "./FooterSection";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import facebook from "../../public/facebook.svg";
import x from "../../public/x.svg";
import instagram from "../../public/instagram.svg";
import { AirbnbFooterLinks, HostingFooterLinks, SupportFooterLinks } from "../../constants";

const icons = [facebook, x, instagram];

export const Footer = () => {
    return (
        <footer className="bg-neutral-50">
            <div className="flex flex-col lg:flex-row px-12 border-t pt-25 pb-12">
                <FooterSection title="Support" items={SupportFooterLinks} />
                <Separator className="inline lg:hidden" />
                <FooterSection title="Hosting" items={HostingFooterLinks} />
                <Separator className="inline lg:hidden" />
                <FooterSection title="Airbnb" items={AirbnbFooterLinks} />
            </div>
            <div className="flex flex-wrap mx-12 text-zinc-800 items-center justify-between py-6 border-t">
                <div className="flex flex-wrap items-center gap-1">
                    <p className="text-nowrap">© 2026 Airbnb, Inc.</p>
                    <span className="inline-flex h-4 w-4 items-center justify-center leading-none">&middot;</span>
                    <p className="text-nowrap">Privacy</p>
                    <span className="inline-flex h-4 w-4 items-center justify-center leading-none">&middot;</span>
                    <p className="text-nowrap">Terms</p>
                    <span className="inline-flex h-4 w-4 items-center justify-center leading-none">&middot;</span>
                    <p className="text-nowrap">Your privacy choices</p>
                </div>
                <div className="flex items-center gap-1">
                    {icons.map((icon, index) => (
                        <Button key={index} variant="ghost" size="icon-lg" className="rounded-full hover:cursor-pointer">
                            <Image
                                src={icon}
                                width={15}
                                height={15}
                                alt={"social"}
                            />
                        </Button>
                    ))}
                </div>
            </div>
        </footer>
    );
}