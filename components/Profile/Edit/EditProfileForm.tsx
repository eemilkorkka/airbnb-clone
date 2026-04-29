"use client";

import { Button } from "@/components/ui/button";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import { Camera } from 'lucide-react';
import { InputDialog } from "./InputDialog";
import React, { useState } from "react";
import { buttons, dialogItems } from "@/constants/edit-profile-form";

export type Item = {
    id: number;
    title: string;
    body: string;
    name: string;
    label?: string;
    content?: React.ReactNode;
}

type ButtonItem = {
    id: number,
    title: string,
    icon: React.ReactNode
}

export const EditProfileForm = () => {
    const [activeDialogItem, setActiveDialogItem] = useState<Item | null>(null);
    const [values, setValues] = useState<{ [key: number]: string }>({});
    const [open, setOpen] = useState(false);

    const handleButtonClick = (button: ButtonItem) => {
        setActiveDialogItem(dialogItems.find((item) => item.id === button.id) || null);
        setOpen(true);
    }

    const handleInputChange = (value: string) => {
        setValues({ ...values, [activeDialogItem?.id || 0]: value });
    }

    return (
        <form className="flex gap-50 mx-auto mt-20">
            <div className="relative h-fit">
                <OwnAvatar size="3xl" />
                <Button variant="secondary" className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white shadow-lg hover:border-black">
                    <Camera className="size-5" fill="black" stroke="white" />
                    Add
                </Button>
            </div>
            <div>
                <div className="space-y-6">
                    <h1 className="font-bold text-3xl">My profile</h1>
                    <p className="text-muted-foreground max-w-xl">Hosts and guests can see your profile and it may appear across Airbnb to help us build trust in our community.</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                    {buttons.map((button) => (
                        <Button
                            key={button.id}
                            variant="ghost"
                            className="flex justify-start gap-4 py-7 border-border border-b-1 border-t-0 border-x-0 hover:border-b-0 rounded-none hover:rounded-md font-normal text-base"
                            onClick={() => handleButtonClick(button)}
                        >
                            {button.icon}
                            {button.title}
                        </Button>
                    ))}
                </div>
            </div>
            <InputDialog
                open={open}
                selectedItem={activeDialogItem}
                value={values[activeDialogItem?.id || 0] ?? ""}
                onChange={handleInputChange}
                onOpenChange={setOpen}
            />
        </form>
    );
}