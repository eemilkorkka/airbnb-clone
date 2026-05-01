"use client";

import { Button } from "@/components/ui/button";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Camera } from 'lucide-react';
import { InputDialog } from "./InputDialog";
import React, { useState } from "react";
import { BUTTONS, DIALOG_ITEMS } from "@/constants/edit-profile-form";
import { useUser } from "@/hooks/useUser";
import { OptionalUserInfo } from "@/types/User";
import { cn, toDecade } from "@/lib/utils";
import { ChevronRight } from 'lucide-react';
import { Textarea } from "@/components/ui/textarea";
import { InterestsDialog } from "./InterestsDialog";

export type Item = {
    id: number;
    title: string;
    body?: string;
    name: string;
    label?: string;
    content?: React.ReactNode;
    maxLength?: number;
}

type ButtonItem = {
    id: number,
    title: string,
    icon: React.ReactNode
}

export const EditProfileForm = () => {
    const { data: user } = useUser();
    const [activeDialogItem, setActiveDialogItem] = useState<Item | null>(null);
    const [aboutMe, setAboutMe] = useState("");
    const [inputDialogOpen, setInputDialogOpen] = useState(false);
    const [interestsDialogOpen, setInterestsDialogOpen] = useState(false);

    const handleButtonClick = (button: ButtonItem) => {
        setActiveDialogItem(DIALOG_ITEMS.find((item) => item.id === button.id) || null);
        setInputDialogOpen(true);
    }

    return (
        <form className="flex flex-col lg:flex-row gap-30 mx-auto mt-20">
            <div className="relative h-fit flex justify-center">
                <OwnAvatar size="3xl" />
                <Button variant="secondary" className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white shadow-lg hover:border-black">
                    <Camera className="size-5" fill="black" stroke="white" />
                    Add
                </Button>
            </div>
            <div className="space-y-12">
                <section>
                    <div className="space-y-6">
                        <h1 className="font-bold text-3xl">My profile</h1>
                        <p className="text-muted-foreground max-w-xl">Hosts and guests can see your profile and it may appear across Airbnb to help us build trust in our community.</p>
                    </div>
                    <div className="mt-4 grid xl:grid-cols-2 gap-x-12">
                        {BUTTONS.map((button) => {
                            const value = user?.optionalUserInfo?.[button.name as keyof OptionalUserInfo];
                            const showColon = typeof value === "boolean" && value === true || value;
                            const decadeBornValue = user?.optionalUserInfo && user?.optionalUserInfo.showDecadeBorn ? toDecade(new Date(user.dateOfBirth).getFullYear()) : null;

                            return (
                                <Button
                                    key={button.id}
                                    variant="ghost"
                                    className="flex justify-start gap-4 py-8 border-border border-b-1 border-t-0 border-x-0 hover:border-b-0 rounded-none hover:rounded-md font-normal text-base"
                                    onClick={() => handleButtonClick(button)}
                                >
                                    <div className={cn(!value && "text-zinc-600")}>{button.icon}</div>
                                    <div className="flex max-w-xs flex-wrap items-start">
                                        <span className={cn(!value && "text-muted-foreground")}>
                                            {button.title}{showColon && ":"}&nbsp;
                                        </span>
                                        <span>{Array.isArray(value) ? value.join(", ") : (button.name === "showDecadeBorn" ? decadeBornValue : value)}</span>
                                    </div>
                                    {value && <ChevronRight className="size-5 ml-auto" />}
                                </Button>
                            )
                        })}
                    </div>
                </section>
                <section className="border-b pb-8">
                    <h2 className="font-bold text-2xl">About me</h2>
                    <Textarea
                        className="mt-6 focus-visible:ring-0 xl:max-w-lg min-h-30 resize-none"
                        placeholder="Tell us a little bit about yourself, so your future hosts or guests can get to know you."
                        maxLength={500}
                        value={aboutMe}
                        onChange={(e) => setAboutMe(e.target.value)}
                    />
                </section>
                <section className="border-b pb-8 space-y-6">
                    <div className="space-y-2">
                        <h2 className="font-bold text-2xl">My interests</h2>
                        <p className="text-muted-foreground">Find common ground with other guests and hosts by adding interests to your profile.</p>
                    </div>
                    <Button variant="secondary" className="py-5.5 px-8" onClick={() => setInterestsDialogOpen(true)}>
                        Add interests
                    </Button>
                </section>
            </div>
            <InputDialog
                key={activeDialogItem?.name}
                open={inputDialogOpen}
                selectedItem={activeDialogItem}
                optionalUserInfo={user?.optionalUserInfo}
                onOpenChange={setInputDialogOpen}
            />
            <InterestsDialog open={interestsDialogOpen} onOpenChange={setInterestsDialogOpen} />
        </form>
    );
}