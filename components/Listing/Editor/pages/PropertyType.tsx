"use client";

import { NativeSelect } from "@/components/ui/custom/NativeSelect";
import { NativeSelectOption } from "@/components/ui/native-select";
import { placeTypes } from "@/constants/place-types";
import { structureOptions } from "@/constants/structures";
import { useState, useTransition } from "react";
import { SaveChanges } from "../SaveChanges";
import { useParams } from "next/navigation";
import { PageHeader } from "../PageHeader";
import chooseStructure from "@/app/actions/become-a-host/step1/chooseStructure";
import choosePrivacyType from "@/app/actions/become-a-host/step1/choosePrivacyType";
import { toastError } from "@/lib/toast";
import addFloorPlan from "@/app/actions/become-a-host/step1/addFloorPlan";

interface PropertyTypeProps {
	structure: string;
	privacyType: string;
	beds: number;
	bathrooms: number;
}

const countArray = Array.from({ length: 51 }, (_, i) => i);

export const PropertyType = ({
	structure,
	privacyType,
	beds,
	bathrooms,
}: PropertyTypeProps) => {
	const params = useParams();
	const [structureState, setStructureState] = useState(structure ?? "");
	const [privacyTypeState, setPrivacyTypeState] = useState(privacyType ?? "");
	const [bedsState, setBedsState] = useState(beds.toString() ?? 0);
	const [bathroomsState, setBathroomsState] = useState(
		bathrooms.toString() ?? 0,
	);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);

		startTransition(async () => {
			const id = params.id as string;

			const [chooseStructureRes, choosePrivacyRes] = await Promise.all([
				chooseStructure(id, undefined, formData),
				choosePrivacyType(id, undefined, formData),
				addFloorPlan(id, undefined, formData),
			]);

			const error = chooseStructureRes?.error || choosePrivacyRes?.error;

			if (error) {
				toastError(error);
				return;
			}
		});
	};

	return (
		<form onSubmit={handleSubmit} className="relative h-full">
			<div className="max-w-3xl mx-auto px-4 sm:px-8">
				<PageHeader
					title="Property type"
					description="Modify the structure and privacy type of your listing."
					listingId={params.id as string}
				/>
				<div className="mt-14 space-y-6">
					<NativeSelect
						placeholder="Structure type"
						value={structureState}
						onChange={(e) => setStructureState(e.target.value)}
					>
						{structureOptions.map((option) => (
							<NativeSelectOption
								key={option.title}
								value={option.title}
								className="text-base"
							>
								{option.title}
							</NativeSelectOption>
						))}
					</NativeSelect>
					<NativeSelect
						placeholder="Place type"
						value={privacyTypeState}
						onChange={(e) => setPrivacyTypeState(e.target.value)}
					>
						{placeTypes.map((option) => (
							<NativeSelectOption
								key={option.title}
								value={option.title}
								className="text-base"
							>
								{option.title}
							</NativeSelectOption>
						))}
					</NativeSelect>
					<NativeSelect
						placeholder="Bathrooms"
						value={bathroomsState}
						onChange={(e) => setBathroomsState(e.target.value)}
					>
						{countArray.map((option) => (
							<NativeSelectOption
								key={option}
								value={option}
								className="text-base"
							>
								{option}
							</NativeSelectOption>
						))}
					</NativeSelect>
					<NativeSelect
						placeholder="Beds"
						value={bedsState}
						onChange={(e) => setBedsState(e.target.value)}
					>
						{countArray.map((option) => (
							<NativeSelectOption
								key={option}
								value={option}
								className="text-base"
							>
								{option}
							</NativeSelectOption>
						))}
					</NativeSelect>
				</div>
			</div>
			<input
				type="hidden"
				name="structure"
				defaultValue={structureState}
			/>
			<input
				type="hidden"
				name="privacyType"
				defaultValue={privacyTypeState}
			/>
			<input
				type="hidden"
				name="bathrooms"
				defaultValue={bathroomsState}
			/>
			<input type="hidden" name="beds" defaultValue={bedsState} />
			<SaveChanges pending={isPending} />
		</form>
	);
};
