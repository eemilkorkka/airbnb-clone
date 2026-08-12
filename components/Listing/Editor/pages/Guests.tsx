"use client";

import { useActionState, useEffect, useState } from "react";
import { SaveChanges } from "../SaveChanges";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { editGuestsCount } from "@/app/actions/listing/editor/editGuestsCount";
import { toastError } from "@/lib/toast";
import Image from "next/image";

export const PERSON_IMAGES = [
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/2b98033d-d5d8-412c-8611-ef0b03530f6a.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/8b90c490-dac6-456c-9a12-752369fcecc9.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/b6c71d7f-e4e9-4586-af50-5bf142de44d9.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/2432a97a-7d97-4815-aea5-5541a342ac62.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/5f95c6dc-e60c-4d8b-8030-38891171e55a.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/58799bdd-2001-4a87-9368-28ad720179db.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/354bca63-8008-45d7-b76f-c1c19a788825.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/70da4d82-9182-4edf-a4ef-97326fcfdd0b.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/701cd29e-3c5e-4055-b54f-2ced17b792d6.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/c948aed8-4ef0-421d-baf3-6a1b3449b7d4.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/27a66ad6-58c9-415d-bf4f-ccb96436b617.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/708f660d-443a-4283-9c36-484029accd65.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/674405ba-1473-4a93-8d91-20e177708fcf.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/66c8a44b-b1f5-49fc-b071-93a052c71715.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/f817a380-05a1-4a1e-9bbe-3ee184aff6b3.png?im_w=320",
	"https://a0.muscache.com/im/pictures/mediaverse/MYS%20Number%20of%20Guests/original/48b87e37-cd4a-4a56-9422-79e278764b6e.png?im_w=320",
];

export const Guests = ({ guestsCount }: { guestsCount: number }) => {
	const params = useParams();
	const [guestsCountValue, setGuestsCountValue] = useState(
		String(guestsCount),
	);

	const editGuestsCountAction = editGuestsCount.bind(
		null,
		params.id as string,
	);
	const [state, action, pending] = useActionState(editGuestsCountAction, {
		success: false,
		error: "",
	});

	const guestsCountNumber = Number(guestsCountValue);

	useEffect(() => {
		if (state.error) {
			toastError(state.error);
		}
	}, [state]);

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;

		if (value === "" || (guestsCountValue === "16" && value === "16")) {
			setGuestsCountValue("1");
			return;
		}

		if (isNaN(Number(value)) || Number(value) >= 17 || Number(value) < 1)
			return;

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
						name="guestsCount"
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
