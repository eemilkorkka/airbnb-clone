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
import React, { useRef, useState } from "react";
import { InterestsSearch } from "./InterestsSearch";
import { Interest } from "@/types/Interests";
import { createClient } from "@/lib/supabase/browser-client";
import { toastError, toastSuccess } from "@/lib/toast";
import { getQueryClient } from "@/lib/getQueryClient";
import { patch } from "@/api/users";

interface InterestsDialogProps {
    open: boolean;
    initialInterests?: Interest[] | null;
    onOpenChange: (open: boolean) => void;
}

const supabase = createClient();
const queryClient = getQueryClient();

export const InterestsDialog = ({ open, initialInterests, onOpenChange }: InterestsDialogProps) => {
    const [selectedInterests, setSelectedInterests] = useState<Interest[]>(initialInterests ?? []);
    const [showMore, setShowMore] = useState(false);
    const previousSelectedInterestsCount = useRef(selectedInterests.length);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const interests = formData.get("interests")?.toString().split(",").filter(Boolean);

        const claimsData = await supabase.auth.getClaims();

        if (!claimsData?.data?.claims) {
            toastError("Unathorized.");
            return;
        }

        const { data: { session } } = await supabase.auth.getSession();

        try {
            await patch(
                session?.access_token || "",
                session?.user.id || "",
                [
                    {
                        "op": "add",
                        "path": "/interests",
                        "value": interests
                    }
                ],
                "/optional-user-info",
            );

            onOpenChange(false);
            queryClient.invalidateQueries({ queryKey: ["authenticated-user"] });
        } catch (error) {
            toastError(error instanceof Error ? error.message : "An unexpected error occurred.");
        }
    }

    const handleTogglePress = (interest: Interest) => {
        const isSelected = selectedInterests.includes(interest);

        if (!isSelected && previousSelectedInterestsCount.current === 19) {
            toastSuccess("You've selected 20 interests");
        }

        if (isSelected) {
            previousSelectedInterestsCount.current = selectedInterests.length - 1;
            setSelectedInterests(prev => prev.filter(i => i !== interest));
        } else {
            previousSelectedInterestsCount.current = selectedInterests.length + 1;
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
            <DialogContent className="rounded-4xl gap-8 sm:max-w-lg ring-0">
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
                                    {INTEREST_TOGGLES.map(interest => {
                                        const isSelected = selectedInterests.includes(interest.title as Interest);
                                        const isDisabled = !isSelected && selectedInterests.length >= 20;

                                        return (
                                            <Toggle
                                                key={interest.title}
                                                disabled={isDisabled}
                                                variant="outline"
                                                pressed={isSelected}
                                                onPressedChange={() => handleTogglePress(interest.title as Interest)}
                                                className={cn("rounded-full p-5 bg-transparent hover:bg-transparent hover:border-primary aria-pressed:bg-transparent",
                                                    isSelected && "border-primary bg-transparent",
                                                )}
                                            >
                                                <div className="flex items-center gap-2">
                                                    {interest.icon}
                                                    {interest.title}
                                                </div>
                                            </Toggle>
                                        );
                                    })}
                                </div>
                                <Button variant="ghost" className="mt-4" onClick={() => setShowMore(prev => !prev)}>Show all</Button>
                            </div>
                            <DialogFooter className="flex items-center justify-between bg-transparent">
                                <p className="mr-auto text-base font-semibold">{selectedInterests.length}/20 selected</p>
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