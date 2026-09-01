"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";

import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "../ui/sheet";
import { useState } from "react";

export const ListingDescriptionSheet = ({
	description,
}: {
	description: string;
}) => {
	const [open, setOpen] = useState(false);

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger
				render={
					<Button
						variant="secondary"
						className="md:hidden w-full p-5.5 text-base"
					>
						Show more
					</Button>
				}
			></SheetTrigger>
			<SheetContent
				side="bottom"
				className="h-screen!"
				showCloseButton={false}
			>
				<SheetHeader>
					<ArrowLeft onClick={() => setOpen(false)} />
					<SheetTitle className="text-2xl font-bold mt-6">
						About this space
					</SheetTitle>
				</SheetHeader>
				<p className="px-4 text-base">{description}</p>
			</SheetContent>
		</Sheet>
	);
};
