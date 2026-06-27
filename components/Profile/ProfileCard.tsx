import { Card, CardContent } from "@/components/ui/card";
import { User } from "@/types/User";
import { Separator } from "../ui/separator";
import { Avatar } from "../User/Avatar";

interface ProfileCardProps {
    user: User | null | undefined;
}

export const ProfileCard = ({ user }: ProfileCardProps) => {

    if (!user) return null;

    return (
        <Card className="w-full max-w-90 py-6 shadow-lg ring-neutral-100 rounded-2xl justify-center">
            <CardContent className="flex flex-row gap-6">
                <div className="flex flex-2 flex-col items-center justify-center gap-4">
                    <Avatar href="/" user={user} size="2xl" />
                    <h2 className="text-2xl font-bold">{user?.firstName}</h2>
                </div>
                <div className="flex-1 flex flex-col items-start gap-2">
                    <div>
                        <div className="font-semibold text-xl">84</div>
                        <div className="text-sm">reviews</div>
                    </div>
                    <Separator />
                    <div>
                        <div className="font-semibold text-xl">4.86</div>
                        <div className="text-sm">rating</div>
                    </div>
                    <Separator />
                    <div>
                        <div className="font-semibold text-xl">1</div>
                        <div className="text-sm">year hosting</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}