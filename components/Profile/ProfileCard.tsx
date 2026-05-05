import { Card, CardContent } from "@/components/ui/card";
import { DEFAULT_PFP_URL } from "@/constants";
import { User } from "@/types/User";
import Image from "next/image";

interface ProfileCardProps {
    user: User | null | undefined;
}

export const ProfileCard = ({ user }: ProfileCardProps) => {
    return (
        <Card className="w-full max-w-90 p-8 justify-center items-center shadow-lg ring-neutral-100 rounded-2xl">
            <CardContent>
                <div className="flex flex-col items-center gap-4">
                    <Image
                        src={user?.image ?? DEFAULT_PFP_URL}
                        alt={user?.firstName ?? ""}
                        width={100}
                        height={100}
                        className="rounded-full"
                    />
                    <h2 className="text-2xl font-bold">{user?.firstName}</h2>
                </div>
            </CardContent>
        </Card>
    );
}