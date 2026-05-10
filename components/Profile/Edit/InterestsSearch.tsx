"use client";

import {
    DialogFooter
} from "@/components/ui/dialog";

import { Checkbox } from "@/components/ui/checkbox";
import { SearchInput } from "@/components/ui/search-input";
import { cn } from "@/lib/utils";
import { ALL_INTERESTS, Interest } from "@/types/Interests";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface InterestsSearchProps {
    selectedInterests: Interest[];
    onInterestToggle: (interest: Interest) => void;
}

export const InterestsSearch = ({ selectedInterests, onInterestToggle }: InterestsSearchProps) => {
    const [search, setSearch] = useState("");

    const handleSearchChange = (value: string) => {
        setSearch(value);
    }

    const handleInterestToggle = (interest: Interest) => {
        onInterestToggle(interest);
    }

    return (
        <>
            <div className="max-h-100 overflow-y-auto overflow-x-hidden">
                <SearchInput placeholder="Search for a language" value={search} onChange={handleSearchChange} />
                <div className="mt-4">
                    {ALL_INTERESTS.map(interest => {
                        const isSelected = selectedInterests.includes(interest.title);
                        const disabled = !isSelected && selectedInterests.length >= 20;

                        return (
                            <div key={interest.title} className={cn("flex items-center justify-between gap-2 py-6 border-b",
                                interest.title.toLowerCase().includes(search.toLowerCase()) ? "flex" : "hidden"
                            )}>
                                <div className="flex gap-4 items-center">
                                    {interest.icon}
                                    <span className="text-base">{interest.title}</span>
                                </div>
                                <Checkbox
                                    checked={isSelected}
                                    disabled={disabled}
                                    className={cn("w-5 h-5 hover:cursor-pointer", disabled && "!cursor-not-allowed opacity-50")}
                                    value={interest.title}
                                    onCheckedChange={() => handleInterestToggle(interest.title)}
                                />
                            </div>
                        )
                    })}
                </div>
            </div>
            <DialogFooter className="bg-transparent">
                <Button type="submit" className="w-full py-5.5 rounded-xl">Done</Button>
            </DialogFooter>
        </>
    );
}