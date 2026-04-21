import Image from "next/image";
import logo from "../public/Logo.svg";

export const Logo = () => {
    return (
        <>
            <div className="shrink-0">
                <Image 
                    src={logo}
                    alt="airbnb"
                    width={110}
                    height={110}
                />
            </div>
        </>
    );
}