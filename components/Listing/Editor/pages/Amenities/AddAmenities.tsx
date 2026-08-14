"use client";

import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { ALL_AMENITIES } from "@/constants/amenities";
import { cn } from "@/lib/utils";
import { useWindowSize } from "@uidotdev/usehooks";
import { Plus } from "lucide-react";
import { useState } from "react";

import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

import {
	Drawer,
	DrawerHeader,
	DrawerContent,
	DrawerFooter,
	DrawerTrigger,
	DrawerTitle,
} from "@/components/ui/drawer";

interface AddAmenitiesProps {
	selectedAmenities: string[];
	onAmenityAdd: (amenity: string) => void;
}

export const AddAmenities = ({
	selectedAmenities,
	onAmenityAdd,
}: AddAmenitiesProps) => {
	const [open, setOpen] = useState(false);
	const { width } = useWindowSize();
	const ADDABLE_AMENITIES = ALL_AMENITIES.filter(
		(amenity) => !selectedAmenities.includes(amenity.title),
	);

	const isOpen = open && ADDABLE_AMENITIES.length > 0;

	const amenitiesJSX = ADDABLE_AMENITIES.map((amenity) => {
		const isSelected = selectedAmenities.includes(amenity.title as string);

		return (
			<Toggle
				key={amenity.title}
				variant="outline"
				pressed={isSelected}
				onPressedChange={() => onAmenityAdd(amenity.title)}
				className={cn(
					"rounded-md sm:rounded-full p-5 bg-transparent hover:bg-transparent hover:border-primary aria-pressed:bg-transparent",
					isSelected && "border-primary bg-transparent",
				)}
			>
				<div className="flex items-center gap-2">
					{amenity.icon}
					{amenity.title}
				</div>
			</Toggle>
		);
	});

	const triggerButton = (
		<Button variant="secondary" size="icon-lg" className="rounded-full">
			<Plus />
		</Button>
	);

	if (width && width > 743) {
		return (
			<Dialog open={isOpen} onOpenChange={setOpen}>
				<DialogTrigger
					nativeButton={true}
					render={triggerButton}
				></DialogTrigger>
				<DialogContent className="rounded-4xl gap-8 sm:max-w-lg ring-0">
					<DialogHeader className="pt-8 px-4">
						<DialogTitle className="text-2xl">
							Add amenities
						</DialogTitle>
					</DialogHeader>
					<div className="pb-6">
						<div className="flex flex-wrap gap-2">
							{amenitiesJSX}
						</div>
					</div>
					<DialogFooter className="flex items-center justify-between bg-transparent">
						<Button
							className="py-5 px-8"
							onClick={() => setOpen(false)}
						>
							Close
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		);
	}

	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger className="hover:cursor-pointer w-full" asChild>
				{triggerButton}
			</DrawerTrigger>
			<DrawerContent className="gap-6 px-4">
				<DrawerHeader>
					<DrawerTitle className="text-xl">Add amenities</DrawerTitle>
				</DrawerHeader>
				{amenitiesJSX}
				<DrawerFooter>
					<Button
						className="px-6 py-4.5"
						onClick={() => setOpen(false)}
					>
						Done
					</Button>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
};
