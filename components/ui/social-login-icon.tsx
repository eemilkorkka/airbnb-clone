import Image from "next/image";
import { Button } from "../ui/button";

export const SocialLoginIcon = ({ src }: { src: string }) => {
    return (
        <Button variant="outline" size="icon-lg" className="w-14 h-14 hover:bg-transparent hover:border-primary">
            <Image
                src={src}
                width={18}
                height={18}
                alt={"apple"}
            />
        </Button>
    );
}