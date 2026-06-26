import { Popover } from "@base-ui/react";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "../../ui/input-group";
import { Separator } from "@/components/ui/separator";

export const TestPopover = () => {
    return (
        <Popover.Root>
            <div className="relative inline-block">

                {/* Popover Content (Bottom layer) */}
                <Popover.Portal>
                    <Popover.Positioner>
                        <Popover.Popup className="absolute z-10 w-120 h-100 bg-white">
                            This is the popover content hiding beneath the trigger.
                        </Popover.Popup>
                    </Popover.Positioner>
                </Popover.Portal>

                {/* Popover Trigger (Top layer) */}
                <Popover.Trigger className="flex relative z-50" nativeButton={false} render={
                    <div className="flex">
                        <InputGroup className="border-none !ring-0">
                            <InputGroupInput
                                type="text"
                                placeholder="Add date"
                                className="hover:cursor-pointer"
                            />
                            <InputGroupAddon align="block-start" className="hover:cursor-pointer">
                                <InputGroupText className="text-xs text-foreground">CHECK-IN</InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                        <Separator orientation="vertical" className="bg-foreground !w-[0.5px]" />
                        <InputGroup className="border-none !ring-0">
                            <InputGroupInput
                                type="text"
                                placeholder="Add date"
                                className="hover:cursor-pointer"
                            />
                            <InputGroupAddon align="block-start" className="hover:cursor-pointer">
                                <InputGroupText className="text-xs text-foreground">CHECKOUT</InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                }>
                </Popover.Trigger>

            </div>
        </Popover.Root>
    );
}