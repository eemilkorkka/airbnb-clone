import Image from "next/image";
import logo from "../../public/airbnb/Logo.svg";
import logoSmall from "../../public/airbnb/Airbnb_Symbol_0.svg";
import Link from "next/link";

export const Logo = () => {
    return (
        <Link href="/" className="shrink-0">
            <div className="hidden md:inline">
                <Image
                    src={logo}
                    alt="airbnb"
                    width={110}
                    height={110}
                    loading="eager"
                />
            </div>
            <div className="inline md:hidden">
                <Image
                    src={logoSmall}
                    alt="airbnb"
                    width={32}
                    height={32}
                    loading="eager"
                />
            </div>
        </Link>
    );
}