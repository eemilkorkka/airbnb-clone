"use client";

import { Button } from "@/components/ui/button";
import { Camera, Plus } from 'lucide-react';
import { InputDialog } from "./InputDialog";
import React, { useState } from "react";
import { BUTTONS, DIALOG_ITEMS } from "@/constants/edit-profile-form";
import { useUser } from "@/hooks/useUser";
import { OptionalUserInfo } from "@/types/User";
import { cn, toDecade } from "@/lib/utils";
import { ChevronRight } from 'lucide-react';
import { Textarea } from "@/components/ui/custom/Textarea";
import { InterestsDialog } from "./InterestsDialog";
import { EditProfileFormSubmit } from "./EditProfileFormSubmit";
import { createClient } from "@/lib/supabase/browser-client";
import { toastError, toastSuccess } from "@/lib/toast";
import { getQueryClient } from "@/lib/getQueryClient";
import { INTERESTS_MAP } from "@/types/Interests";
import { DEFAULT_PFP_URL } from "@/constants/general";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { patch } from "@/api/users";
import { useRouter } from "next/navigation";
import { PatchDocument } from "@/types/PatchDocument";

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

const supabase = createClient();
const queryClient = getQueryClient();

export const EditProfileForm = () => {
    const { data: user } = useUser();
    const router = useRouter();
    const [activeDialogItem, setActiveDialogItem] = useState<Item | null>(null);
    const [aboutMe, setAboutMe] = useState(user?.aboutMe ?? "");
    const [inputDialogOpen, setInputDialogOpen] = useState(false);
    const [interestsDialogOpen, setInterestsDialogOpen] = useState(false);

    const [selectedProfilePicture, setSelectedProfilePicture] = useState<File | null>(null);
    const profilePicturePickerRef = React.useRef<HTMLInputElement>(null);
    const avatarPreview = selectedProfilePicture ? URL.createObjectURL(selectedProfilePicture) : user?.image ?? DEFAULT_PFP_URL;

    const handleButtonClick = (button: ButtonItem) => {
        setActiveDialogItem(DIALOG_ITEMS.find((item) => item.id === button.id) || null);
        setInputDialogOpen(true);
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setSelectedProfilePicture(file);
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const claimsData = await supabase.auth.getClaims();

        if (!claimsData?.data?.claims) {
            toastError("Unathorized.");
            return;
        }

        const { data: { session } } = await supabase.auth.getSession();

        const patchOperations: PatchDocument[] = [
            {
                "op": "add",
                "path": "/aboutMe",
                "value": aboutMe
            }
        ];

        if (selectedProfilePicture && avatarPreview !== user?.image) {
            const { data, error } = await supabase.storage.from("Profiles").upload(`${session?.user.id}/profile.jpg`, selectedProfilePicture, {
                cacheControl: "3600",
                upsert: true
            });

            if (error) {
                toastError("Failed to upload profile picture.");
                return;
            }

            const publicUrl = `${process.env.NEXT_PUBLIC_SUPABASE_PROFILES_BUCKET_URL}/${data.path}`;

            patchOperations.push({
                "op": "add",
                "path": "/image",
                "value": publicUrl
            });
        }

        try {
            await patch(
                session?.access_token || "",
                session?.user.id || "",
                patchOperations,
            );

            toastSuccess("Success!");
            queryClient.invalidateQueries({ queryKey: ["authenticated-user"] });
            router.push("/users/profile");
        } catch (error) {
            toastError(error instanceof Error ? error.message : "An unexpected error occurred.");
        }
    }

    const hasInterestsPicked = user?.optionalUserInfo?.interests && user.optionalUserInfo.interests.length > 0;

    return (
        <>
            <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-30 mx-auto mt-20">
                <div className="relative h-fit flex justify-center">
                    <Avatar size="3xl">
                        <AvatarImage src={avatarPreview} alt="Profile picture" />
                        <AvatarFallback />
                    </Avatar>
                    <Button variant="secondary" className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white shadow-lg hover:border-primary hover:bg-background" onClick={() => profilePicturePickerRef.current?.click()}>
                        <Camera className="size-5" fill="black" stroke="white" />
                        Add
                    </Button>
                </div>
                <div>
                    <section>
                        <div className="space-y-6">
                            <h1 className="font-bold text-3xl">My profile</h1>
                            <p className="text-muted-foreground max-w-xl">Hosts and guests can see your profile and it may appear across Airbnb to help us build trust in our community.</p>
                        </div>
                        <div className="mt-4 grid xl:grid-cols-2 gap-x-12">
                            {BUTTONS.map((button) => {
                                const value = user?.optionalUserInfo?.[button.name as keyof OptionalUserInfo];
                                const hasValue = Array.isArray(value) ? value.length > 0 : !!value;
                                const showColon = hasValue && (typeof value !== "boolean" || value === true);
                                const decadeBornValue = user?.optionalUserInfo && user?.optionalUserInfo.showDecadeBorn ? toDecade(new Date(user.dateOfBirth).getFullYear()) : null;

                                return (
                                    <Button
                                        key={button.id}
                                        variant="ghost"
                                        className="flex justify-start gap-4 py-8 border-border border-b-1 border-t-0 border-x-0 hover:border-b-0 rounded-none hover:rounded-md font-normal text-base"
                                        onClick={() => handleButtonClick(button)}
                                    >
                                        <div className={cn(!hasValue && "text-zinc-600")}>{button.icon}</div>
                                        <div className="flex max-w-xs flex-wrap items-start">
                                            <span className={cn(!hasValue && "text-muted-foreground")}>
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
                    <section className="border-b pb-8 mt-14">
                        <h2 className="font-bold text-2xl">About me</h2>
                        <Textarea
                            key={user?.aboutMe}
                            className="mt-6 focus-visible:ring-0 min-h-30 resize-none"
                            parentClassName="xl:max-w-lg"
                            name="aboutMe"
                            placeholder="Tell us a little bit about yourself, so your future hosts or guests can get to know you."
                            maxLength={500}
                            defaultValue={user?.aboutMe ?? ""}
                            onChange={(e) => setAboutMe(e.target.value)}
                        />
                    </section>
                    <section className="border-b pb-8 space-y-6 mt-14">
                        <div className="space-y-2">
                            <h2 className="font-bold text-2xl">My interests</h2>
                            <p className="text-muted-foreground">Find common ground with other guests and hosts by adding interests to your profile.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 max-w-2xl">
                            {!hasInterestsPicked ? (
                                <>
                                    <Button variant="outline" className="border-dashed border-zinc-300 hover:bg-transparent rounded-full px-10 py-5" onClick={() => setInterestsDialogOpen(true)}>
                                        <Plus className="size-6 stroke-zinc-500" />
                                    </Button>
                                    <Button variant="outline" className="border-dashed border-zinc-300 hover:bg-transparent rounded-full px-10 py-5" onClick={() => setInterestsDialogOpen(true)}>
                                        <Plus className="size-6 stroke-zinc-500" />
                                    </Button>
                                    <Button variant="outline" className="border-dashed border-zinc-300 hover:bg-transparent rounded-full px-10 py-5" onClick={() => setInterestsDialogOpen(true)}>
                                        <Plus className="size-6 stroke-zinc-500" />
                                    </Button>
                                </>
                            ) : (
                                <>
                                    {user?.optionalUserInfo?.interests?.map((interest) => (
                                        <div key={interest} className="flex items-center gap-2">
                                            {INTERESTS_MAP[interest]}
                                            <span>{interest}</span>
                                        </div>
                                    ))}
                                </>
                            )}
                        </div>
                        <Button variant="secondary" className="py-5.5 px-8 rounded-xl" onClick={() => setInterestsDialogOpen(true)}>
                            Add interests
                        </Button>
                    </section>
                    <EditProfileFormSubmit />
                </div>
                <input
                    ref={profilePicturePickerRef}
                    type="file"
                    accept="image/*"
                    name="image"
                    className="hidden"
                    onChange={handleFileChange}
                />
            </form>
            <InputDialog
                key={activeDialogItem?.name}
                open={inputDialogOpen}
                selectedItem={activeDialogItem}
                optionalUserInfo={user?.optionalUserInfo}
                onOpenChange={setInputDialogOpen}
            />
            <InterestsDialog
                key={interestsDialogOpen.toString()}
                open={interestsDialogOpen}
                initialInterests={user?.optionalUserInfo?.interests}
                onOpenChange={setInterestsDialogOpen}
            />
        </>
    );
}