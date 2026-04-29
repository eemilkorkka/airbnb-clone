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

interface InputDialogProps {
    open: boolean;
    selectedItem: Item | null;
    value: string;
    onChange: (value: string) => void;
    onOpenChange: (open: boolean) => void;
}

export const InputDialog = ({ open, selectedItem, value, onChange, onOpenChange }: InputDialogProps) => {
    
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
    }
    
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="rounded-2xl gap-8 sm:max-w-lg ring-0">
                <DialogHeader className="pt-8 px-4">
                    <DialogTitle className="text-2xl">{selectedItem?.title}</DialogTitle>
                    <DialogDescription>
                        {selectedItem?.body}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="px-4">
                        {selectedItem?.content ? selectedItem.content : (
                            <Input
                                type="text"
                                label={selectedItem?.label || ""}
                                maxLength={40}
                                name={selectedItem?.name}
                                value={value}
                                onChange={(e) => onChange(e.target.value)}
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