import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Item } from "./EditProfileForm";
import { Input } from "@/components/ui/custom/Input";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/browser-client";
import { toastError, toastSuccess } from "@/lib/toast";
import { getQueryClient } from "@/lib/getQueryClient";
import { useState } from "react";
import { OptionalUserInfo } from "@/types/User";
import { patch } from "@/api/users";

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
                        "path": `/` + selectedItem?.name,
                        "value": patchValue
                    }
                ],
                "/optional-user-info",
            );

            onOpenChange(false);
            queryClient.invalidateQueries({ queryKey: ["authenticated-user"] });
        } catch (error) {
            toastError(error instanceof Error ? error.message : "An error occurred while updating your profile. Please try again.");
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="rounded-4xl gap-8 sm:max-w-lg ring-0">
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
                                name={selectedItem?.name}
                                value={value}
                                maxLength={selectedItem?.maxLength ?? 40}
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