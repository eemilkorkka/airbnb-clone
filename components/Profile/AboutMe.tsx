"use client";

import { OwnProfileCard } from "@/components/Profile/OwnProfileCard";
import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/useUser";
import { toDecade } from "@/lib/utils";

import {
    Balloon,
    BookMarked,
    Briefcase,
    Clock,
    Globe,
    GraduationCap,
    Languages,
    Lightbulb,
    Music,
    PawPrint,
    Wand
} from "lucide-react";

import Link from "next/link";

export const AboutMe = () => {
    const { data: user } = useUser();

    const optionalInfo = [
        {
            id: 1, title: "Where I went to school:", icon: <GraduationCap />, value: user?.optionalUserInfo?.school
        },
        {
            id: 2, title: "What I do for work:", icon: <Briefcase />, value: user?.optionalUserInfo?.work
        },
        {
            id: 3, title: "Pets:", icon: <PawPrint />, value: user?.optionalUserInfo?.pets
        },
        {
            id: 4, title: "Decade I was born:", icon: <Balloon />, value: user?.optionalUserInfo?.showDecadeBorn ? toDecade(new Date(user.dateOfBirth).getFullYear()) : null
        },
        {
            id: 5, title: "My most useless skill:", icon: <Wand />, value: user?.optionalUserInfo?.mostUselessSkill
        },
        {
            id: 6, title: "Fun fact about me:", icon: <Lightbulb />, value: user?.optionalUserInfo?.funFact
        },
        {
            id: 7, title: "I spend too much time on:", icon: <Clock />, value: user?.optionalUserInfo?.spendTooMuchTimeOn
        },
        {
            id: 8, title: "My favorite song in high school:", icon: <Music />, value: user?.optionalUserInfo?.favoriteSongInHighSchool
        },
        {
            id: 9, title: "My biography title would be:", icon: <BookMarked />, value: user?.optionalUserInfo?.biographyTitle
        },
        {
            id: 10, title: "I'm obsessed with:", icon: <Lightbulb />, value: user?.optionalUserInfo?.obsessedWith
        },
        {
            id: 11, title: "Speaks", icon: <Languages />, value: user?.optionalUserInfo?.languages?.map(lang => lang).join(", ")
        },
        {
            id: 12, title: "I live in:", icon: <Globe />, value: user?.optionalUserInfo?.location
        }
    ];

    const hasOptionalInfo = optionalInfo.some(info => info.value);

    return (
        <div className="space-y-6">
            <div className="hidden md:flex gap-4 items-center">
                <h1 className="text-3xl font-semibold">About me</h1>
                <Link href="/users/profile/edit">
                    <Button variant="secondary" className="p-4.5">Edit</Button>
                </Link>
            </div>
            <div className="flex flex-col xl:flex-row gap-12 border-b pb-10">
                <OwnProfileCard />
                <div className="space-y-4">
                    {!hasOptionalInfo ? (
                        <>
                            <h2 className="text-xl font-semibold">Complete your profile</h2>
                            <p className="max-w-sm text-muted-foreground">
                                Your Airbnb profile is an important part of every reservation.
                                Complete yours to help other hosts and guests to get to know you.
                            </p>
                            <Link href="/users/profile/edit">
                                <Button className="bg-airbnb p-5">Get started</Button>
                            </Link>
                        </>
                    ) : (
                        <div>
                            {optionalInfo.filter(info => info.value).map(info => (
                                <div key={info.id} className="flex gap-3 my-4">
                                    {info.icon}
                                    <div className="flex flex-wrap gap-1">
                                        <p className="text-nowrap">{info.title}</p>
                                        <span className="text-nowrap">{info.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}