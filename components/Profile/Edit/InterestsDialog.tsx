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
import { InterestsSearch } from "./InterestsSearch";
import { Interest } from "@/types/Interests";

interface InterestsDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const InterestsDialog = ({ open, onOpenChange }: InterestsDialogProps) => {
    const [selectedInterests, setSelectedInterests] = useState<Interest[]>([]);
    const [showMore, setShowMore] = useState(false);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
    }

    const handleTogglePress = (interest: Interest) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(prev => prev.filter(i => i !== interest));
        } else {
            setSelectedInterests(prev => [...prev, interest]);
        }
    }

    const handleOpenChange = (open: boolean) => {
        if (showMore) {
            setShowMore(false);
        } else {
            onOpenChange(open);
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="rounded-2xl gap-8 sm:max-w-lg ring-0">
                {!showMore ? (
                    <DialogHeader className="pt-8 px-4">
                        <DialogTitle className="text-2xl">What are you into?</DialogTitle>
                        <DialogDescription className="text-base">
                            Pick some interests you enjoy that you want to show on your profile
                        </DialogDescription>
                    </DialogHeader>
                ) : (
                    <DialogHeader className="p-0">
                        <DialogTitle className="text-base mx-auto">Interests</DialogTitle>
                    </DialogHeader>
                )}
                <form onSubmit={handleSubmit}>
                    {!showMore ? (
                        <>
                            <div className="pb-6">
                                <div className="flex flex-wrap gap-2">
                                    {INTEREST_TOGGLES.map(interest => (
                                        <Toggle
                                            key={interest.id}
                                            variant="outline"
                                            pressed={selectedInterests.includes(interest.title as Interest)}
                                            onPressedChange={() => handleTogglePress(interest.title as Interest)}
                                            className={cn("rounded-full p-5 bg-transparent hover:bg-transparent hover:border-black aria-pressed:bg-transparent",
                                                selectedInterests.includes(interest.title as Interest) && "border-black bg-transparent"
                                            )}
                                        >
                                            <div className="flex items-center gap-2">
                                                {interest.icon}
                                                {interest.title}
                                            </div>
                                        </Toggle>
                                    ))}
                                </div>
                                <Button variant="ghost" className="mt-4" onClick={() => setShowMore(prev => !prev)}>Show all</Button>
                            </div>
                            <DialogFooter className="bg-transparent">
                                <Button type="submit" className="py-5 px-8">Save</Button>
                            </DialogFooter>
                        </>
                    ) : (
                        <InterestsSearch selectedInterests={selectedInterests} onInterestToggle={handleTogglePress} />
                    )}
                    <input type="hidden" name="interests" value={selectedInterests.join(",")} />
                </form>
            </DialogContent>
        </Dialog>
    );
}