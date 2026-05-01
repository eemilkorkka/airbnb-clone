import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Item } from "./EditProfileForm";
import { Input } from "@/components/Input";
import { Button } from "@/components/ui/button";
import { API_URL } from "@/constants";
import { createClient } from "@/lib/supabase/browser-client";
import { toastError } from "@/lib/toast";
import { getQueryClient } from "@/lib/getQueryClient";
import { useState } from "react";
import { OptionalUserInfo } from "@/types/User";

interface InputDialogProps {
    open: boolean;
    selectedItem: Item | null;
    optionalUserInfo: OptionalUserInfo | null | undefined;
    onOpenChange: (open: boolean) => void;
}

const supabase = createClient();
const queryClient = getQueryClient();

export const InputDialog = ({ open, selectedItem, optionalUserInfo, onOpenChange }: InputDialogProps) => {

    const [value, setValue] = useState(optionalUserInfo?.[selectedItem?.name as keyof OptionalUserInfo] as string ?? "");

    const getValueToSubmit = (formData: FormData) => {
        if (!selectedItem) return null;

        if (selectedItem.name === "languages") {
            const languages = formData.get("languages")?.toString().split(",");

            if (languages && languages.filter(lang => lang.trim() !== "").length > 0) {
                return languages;
            }

            return [];
        }

        if (selectedItem.name === "showDecadeBorn") {
            return formData.get("showDecadeBorn") === "on";
        }

        return value;
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const patchValue = getValueToSubmit(formData);
        console.log("Value to submit:", patchValue);

        const { data: { session } } = await supabase.auth.getSession();

        const response = await fetch(`${API_URL}/users/${session?.user.id}/optional-user-info`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json-patch+json",
                "Authorization": `Bearer ${session?.access_token}`
            },
            body: JSON.stringify([
                {
                    "op": selectedItem?.name === "showDecadeBorn" ? "replace" : "add",
                    "path": `/${selectedItem?.name || ""}`,
                    "value": patchValue
                }
            ]),
        });

        const data = await response.json();

        if (!response.ok) {
            toastError(data.message || "Something went wrong");
        } else {
            onOpenChange(false);
            queryClient.invalidateQueries({ queryKey: ["authenticated-user"] });
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="rounded-2xl gap-8 sm:max-w-lg ring-0">
                <DialogHeader className="pt-8 px-4">
                    <DialogTitle className="text-2xl">{selectedItem?.title}</DialogTitle>
                    <DialogDescription className="text-base">
                        {selectedItem?.body}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="px-4 pb-6">
                        {selectedItem?.content ? selectedItem.content : (
                            <Input
                                type="text"
                                label={selectedItem?.label || ""}
                                maxLength={selectedItem?.maxLength ?? 40}
                                name={selectedItem?.name}
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                            />
                        )}
                    </div>
                    <DialogFooter className="bg-transparent">
                        <Button type="submit" className="py-5 px-8">Save</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}