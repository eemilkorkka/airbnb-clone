import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Ellipsis } from "lucide-react";
import { ConfirmDeletionDialog } from "./ConfirmDeletionDialog";

const POPOVER_ITEMS = [
    {
        label: "Move backward",
        action: "move-backward"
    },
    {
        label: "Move forward",
        action: "move-forward"
    },
    {
        label: "Make cover photo",
        action: "make-cover-photo"
    }
];

interface GridItemPopoverProps {
    src: string;
    onMoveBackward: () => void;
    onMoveForward: () => void;
    onMakeCoverPhoto: () => void;
    onDelete: () => void;
}

export const GridItemPopover = ({ 
    src, 
    onMoveBackward, 
    onMoveForward, 
    onMakeCoverPhoto, 
    onDelete 
}: GridItemPopoverProps) => {
    
    const handleAction = (action: string) => {
        switch (action) {
            case "move-backward":
                onMoveBackward();
                break;
            case "move-forward":
                onMoveForward();
                break;
            case "make-cover-photo":
                onMakeCoverPhoto();
                break;
            case "delete":
                onDelete();
                break;
            default:
                break;
        }
    }

    return (
        <Popover>
            <PopoverTrigger nativeButton={true} render={
                <Button size="icon" className="absolute top-4 right-4 rounded-full bg-white shadow-lg border border-border opacity-75">
                    <Ellipsis className="text-foreground" />
                </Button>
            }>
            </PopoverTrigger>
            <PopoverContent className="p-0 gap-0 ring-0 max-w-50" align="end">
                {POPOVER_ITEMS.map((item) => (
                    <Button
                        key={item.action}
                        variant="ghost"
                        className="justify-start rounded-none font-normal px-4 py-6 hover:bg-muted-foreground/10"
                        onClick={() => handleAction(item.action)}
                    >
                        {item.label}
                    </Button>
                ))}
                <ConfirmDeletionDialog src={src} onConfirm={onDelete} />
            </PopoverContent>
        </Popover>
    );
}