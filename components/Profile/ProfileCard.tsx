import { Card, CardContent } from "@/components/ui/card";
import { DEFAULT_PFP_URL } from "@/constants/general";
import { User } from "@/types/User";
import Image from "next/image";
import { OwnAvatar } from "../User/OwnAvatar";

interface ProfileCardProps {
    user: User | null | undefined;
}

export const ProfileCard = ({ user }: ProfileCardProps) => {
    return (
        <Card className="w-full max-w-90 p-8 justify-center items-center shadow-lg ring-neutral-100 rounded-2xl">
            <CardContent>
                <div className="flex flex-col items-center gap-4">
                    <OwnAvatar size="2xl" />
                    <h2 className="text-2xl font-bold">{user?.firstName}</h2>
                </div>
            </CardContent>
        </Card>
    );
}