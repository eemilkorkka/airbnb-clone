"use client";

import { useWindowSize } from "@uidotdev/usehooks";

import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

import {
	Drawer,
	DrawerContent,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/ui/drawer";

import { useState } from "react";
import { Button } from "../ui/button";
import { ALL_AMENITIES } from "@/constants/amenities";
import { ArrowLeft } from "lucide-react";

export const AmenitiesDialog = ({ amenities }: { amenities: string[] }) => {
	const { width } = useWindowSize();
	const [open, setOpen] = useState(false);

	const triggerButton = (
		<Button variant="secondary" className="mt-4 md:w-fit p-5.5 text-base">
			Show all {amenities.length} amenities
		</Button>
	);

	const amenitiesJSX = amenities.map((amenity) => {
		const icon = ALL_AMENITIES.find((a) => a.title === amenity)?.icon;

		return (
			<div
				key={amenity}
				className="flex items-center gap-4 p-4 border-bottom"
			>
				{icon} {amenity}
			</div>
		);
	});

	if (width && width > 743) {
		return (
			<Dialog open={open} onOpenChange={setOpen}>
				<DialogTrigger
					className="hover:cursor-pointer"
					nativeButton={true}
					render={triggerButton}
				></DialogTrigger>
				<DialogContent className="rounded-4xl min-w-lg">
					<DialogHeader>
						<DialogTitle className="mr-auto text-xl px-2 mt-2">
							What this place offers
						</DialogTitle>
					</DialogHeader>
					<div className="overflow-auto max-h-100">
						{amenitiesJSX}
					</div>
				</DialogContent>
			</Dialog>
		);
	}

	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger className="hover:cursor-pointer w-full" asChild>
				{triggerButton}
			</DrawerTrigger>
			<DrawerContent className="gap-6 rounded-t-4xl max-h-[95vh]! h-[95vh]">
				<DrawerHeader className="py-0">
					<ArrowLeft onClick={() => setOpen(false)} />
					<DrawerTitle className="text-2xl mr-auto font-bold mt-6">
						What this place offers
					</DrawerTitle>
				</DrawerHeader>
				<div className="overflow-auto h-full">{amenitiesJSX}</div>
			</DrawerContent>
		</Drawer>
	);
};
