import { OwnProfileCard } from "@/components/Profile/OwnProfileCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function OwnProfilePage() {
    return (
        <div className="space-y-6">
            <div className="flex gap-4 items-center">
                <h1 className="text-3xl font-semibold">About me</h1>
                <Link href="/users/profile/edit">
                    <Button variant="secondary" className="p-4.5">Edit</Button>
                </Link>
            </div>
            <div className="flex flex-col lg:flex-row gap-12 border-b pb-10">
                <OwnProfileCard />
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">Complete your profile</h2>
                    <p className="max-w-sm text-muted-foreground">
                        Your Airbnb profile is an important part of every reservation.
                        Complete yours to help other hosts and guests to get to know you.
                    </p>
                    <Link href="/users/profile/edit">
                        <Button className="bg-rose-500 p-5">Get started</Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}