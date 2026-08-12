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

interface PropertyTypeProps {
	structure: string;
	privacyType: string;
}

export const PropertyType = ({ structure, privacyType }: PropertyTypeProps) => {
	const params = useParams();
	const [structureState, setStructureState] = useState(structure);
	const [privacyTypeState, setPrivacyTypeState] = useState(privacyType);
	const [isPending, startTransition] = useTransition();

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);

		startTransition(async () => {
			const chooseStructureRes = await chooseStructure(
				params.id as string,
				undefined,
				formData,
			);

			const choosePrivacyRes = await choosePrivacyType(
				params.id as string,
				undefined,
				formData,
			);

			const error = chooseStructureRes?.error || choosePrivacyRes?.error;

			if (error) {
				toastError(error);
				return;
			}
		});
	};

	return (
		<form onSubmit={handleSubmit} className="relative h-full">
			<div className="max-w-3xl mx-auto px-8">
				<PageHeader
					title="Property type"
					description="Modify the structure and privacy type of your listing."
				/>
				<div className="mt-14 space-y-8">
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
			<SaveChanges pending={isPending} />
		</form>
	);
};
