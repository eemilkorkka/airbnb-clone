"use client";

import { useActionState, useEffect, useState } from "react";
import { PageHeader } from "../PageHeader";
import { SaveChanges } from "../SaveChanges";
import { useParams } from "next/navigation";
import addDescription from "@/app/actions/become-a-host/step2/addDescription";
import { toastError } from "@/lib/toast";
import { initialState } from "@/types/Listing";

export const Description = ({ description }: { description: string }) => {
	const params = useParams();
	const [descriptionValue, setDescriptionValue] = useState(description ?? "");

	const addDescriptionAction = addDescription.bind(null, params.id as string);
	const [state, action, pending] = useActionState(
		addDescriptionAction,
		initialState,
	);

	useEffect(() => {
		if (state?.error) {
			toastError(state.error);
		}
	}, [state]);

	return (
		<form action={action} className="relative h-full">
			<div className="max-w-3xl mx-auto px-4 sm:px-8">
				<PageHeader
					title="Description"
					description="Let guests know why they'll love staying at your place."
					listingId={params.id as string}
				/>
				<div className="mt-8 space-y-1">
					<p className="text-sm text-muted-foreground">
						<span className="font-bold text-zinc-500">
							{descriptionValue.length}/500
						</span>{" "}
						available
					</p>
					<textarea
						name="description"
						value={descriptionValue}
						onChange={(e) => setDescriptionValue(e.target.value)}
						rows={24}
						className="w-full max-h-70 resize-none"
					/>
				</div>
			</div>
			<SaveChanges pending={pending} />
		</form>
	);
};
