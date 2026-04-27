import {
    Avatar as ShadcnAvatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import { User } from "@/types/User";
import Link from "next/link";

interface AvatarProps {
    href: string;
    user: User;
}

export const Avatar = ({ href, user}: AvatarProps) => {
    return (
        <Link href={href}>
            <ShadcnAvatar size="lg">
                <AvatarImage
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                />
                <AvatarFallback>ER</AvatarFallback>
            </ShadcnAvatar>
        </Link>
    );
}