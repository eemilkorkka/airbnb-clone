import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface ConfirmDeletionDialogProps {
    src: string;
    onConfirm: () => void;
}

export const ConfirmDeletionDialog = ({ src, onConfirm }: ConfirmDeletionDialogProps) => {
    return (
        <AlertDialog>
            <AlertDialogTrigger nativeButton={true} render={
                <Button
                    variant="ghost"
                    className="justify-start rounded-none font-normal px-4 py-6 hover:bg-muted-foreground/10"
                >
                    Delete
                </Button>
            }>
            </AlertDialogTrigger>
            <AlertDialogContent className="ring-0 py-8">
                <Image
                    src={src}
                    width={150}
                    height={150}
                    className="rounded-lg mx-auto aspect-square object-cover"
                    alt="Listing photo"
                />
                <AlertDialogTitle className="text-xl text-center">Permanently delete 1 photo from your listing?</AlertDialogTitle>
                <AlertDialogAction onClick={onConfirm} className="py-5.5">Delete</AlertDialogAction>
                <AlertDialogCancel variant="ghost" className="py-5.5">Cancel</AlertDialogCancel>
            </AlertDialogContent>
        </AlertDialog>
    );
}