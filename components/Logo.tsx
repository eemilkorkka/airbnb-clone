import Image from "next/image";
import logo from "../public/Logo.svg";
import Link from "next/link";

export const Logo = () => {
    return (
        <Link href="/" className="shrink-0">
            <Image
                src={logo}
                alt="airbnb"
                width={110}
                height={110}
            />
        </Link>
    );
}