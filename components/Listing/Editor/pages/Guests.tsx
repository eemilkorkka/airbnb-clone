"use client";

import { useActionState, useEffect, useState } from "react";
import { SaveChanges } from "../SaveChanges";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { toastError } from "@/lib/toast";
import Image from "next/image";
import { PERSON_IMAGES } from "@/constants/person-images";
import { initialState } from "@/types/Listing";
import addFloorPlan from "@/app/actions/become-a-host/step1/addFloorPlan";

export const Guests = ({ guestsCount }: { guestsCount: number }) => {
	const params = useParams();
	const [guestsCountValue, setGuestsCountValue] = useState(
		String(guestsCount) ?? "1",
	);

	const addFloorPlanAction = addFloorPlan.bind(null, params.id as string);
	const [state, action, pending] = useActionState(
		addFloorPlanAction,
		initialState,
	);

	const guestsCountNumber = Number(guestsCountValue);

	useEffect(() => {
		if (state?.error) {
			toastError(state.error);
		}
	}, [state]);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;

		if (value === "" || (guestsCountValue === "16" && value === "16")) {
			setGuestsCountValue("1");
			return;
		}

		const number = Number(value);

		if (isNaN(number) || number >= 17 || number < 1) return;

		setGuestsCountValue(value);
	};

	return (
		<form
			action={action}
			className="relative w-full h-full flex flex-col mt-30"
		>
			<div className="max-w-3xl mx-auto space-y-8">
				<div className="relative flex justify-center">
					{Array.from({ length: guestsCountNumber }, (_, index) => (
						<Image
							key={PERSON_IMAGES[index]}
							src={PERSON_IMAGES[index]}
							alt={`Person ${index + 1}`}
							width={100}
							height={100}
							className="-ml-14 aspect-square object-cover"
						/>
					))}
				</div>
				<p className="text-base text-muted-foreground text-center">
					How many guests can fit comfortably in your space?
				</p>
				<div className="flex items-center justify-center gap-2">
					<Button
						type="button"
						disabled={guestsCountNumber == 1}
						variant="secondary"
						className="rounded-full"
						size="icon"
						onClick={() =>
							setGuestsCountValue(
								String(Math.max(1, guestsCountNumber - 1)),
							)
						}
					>
						<Minus />
					</Button>
					<input
						type="text"
						name="guests"
						value={`${guestsCountValue}${guestsCountValue === "16" ? "+" : ""}`}
						onChange={handleInputChange}
						className="text-7xl font-semibold text-center px-4 max-w-40 focus:border"
					/>
					<Button
						type="button"
						disabled={guestsCountNumber == 16}
						variant="secondary"
						className="rounded-full"
						size="icon"
						onClick={() =>
							setGuestsCountValue(
								String(Math.min(16, guestsCountNumber + 1)),
							)
						}
					>
						<Plus />
					</Button>
				</div>
			</div>
			<SaveChanges pending={pending} />
		</form>
	);
};
