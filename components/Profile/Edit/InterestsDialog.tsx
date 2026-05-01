import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Toggle } from "@/components/ui/toggle";
import { INTEREST_TOGGLES } from "@/constants/edit-profile-form";
import { cn } from "@/lib/utils";
import React, { useState } from "react";

interface InterestsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const InterestsDialog = ({ open, onOpenChange }: InterestsDialogProps) => {
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
    }

    const handleTogglePress = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(prev => prev.filter(i => i !== interest));
        } else {
            setSelectedInterests(prev => [...prev, interest]);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="rounded-2xl gap-8 sm:max-w-lg ring-0">
                <DialogHeader className="pt-8 px-4">
                    <DialogTitle className="text-2xl">What are you into?</DialogTitle>
                    <DialogDescription className="text-base">
                        Pick some interests you enjoy that you want to show on your profile
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="pb-6">
                        <div className="flex flex-wrap gap-2">
                            {INTEREST_TOGGLES.map(interest => (
                                <Toggle
                                    key={interest.id}
                                    variant="outline"
                                    pressed={selectedInterests.includes(interest.title)}
                                    onPressedChange={() => handleTogglePress(interest.title)}
                                    className={cn("rounded-full p-5 bg-transparent hover:bg-transparent hover:border-black aria-pressed:bg-transparent",
                                        selectedInterests.includes(interest.title) && "border-black bg-transparent"
                                    )}
                                >
                                    <div className="flex items-center gap-2">
                                        {interest.icon}
                                        {interest.title}
                                    </div>
                                </Toggle>
                            ))}
                        </div>
                        <Button variant="ghost" className="mt-4">Show all</Button>
                    </div>
                    <input type="hidden" name="languages" value={selectedInterests.join(",")} />
                    <DialogFooter className="bg-transparent">
                        <Button type="submit" className="py-5 px-8">Save</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}