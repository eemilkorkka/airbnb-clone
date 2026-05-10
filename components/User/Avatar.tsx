import {
    Avatar as ShadcnAvatar,
    AvatarFallback,
    AvatarImage,
    AvatarSizes,
} from "@/components/ui/avatar";

import { User } from "@/types/User";

import Link from "next/link";

interface AvatarProps {
    href: string;
    user: User;
    size: AvatarSizes;
}

export const Avatar = ({ href, user, size }: AvatarProps) => {
    return (
        <Link href={href}>
            <ShadcnAvatar size={size}>
                <AvatarImage
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                />
                <AvatarFallback>ER</AvatarFallback>
            </ShadcnAvatar>
        </Link>
    );
}