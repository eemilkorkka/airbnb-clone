"use client";

import { Button } from "@/components/ui/button";
import { PageHeader } from "../../PageHeader";
import { ALL_AMENITIES } from "@/constants/amenities";
import { useActionState, useEffect, useState } from "react";
import { AddAmenities } from "./AddAmenities";
import { useParams } from "next/navigation";
import addAmenities from "@/app/actions/become-a-host/step2/addAmenities";
import { RemoveAmenity } from "./RemoveAmenity";
import { SaveChanges } from "../../SaveChanges";
import { toastError } from "@/lib/toast";
import { initialState } from "@/types/Listing";

export const Amenities = ({ amenities }: { amenities: string[] }) => {
	const params = useParams();
	const [selectedAmenities, setSelectedAmenities] = useState(amenities ?? []);
	const [isEditing, setIsEditing] = useState(false);

	const addAmenitiesAction = addAmenities.bind(null, params.id as string);

	const [state, action, pending] = useActionState(
		addAmenitiesAction,
		initialState,
	);

	const handleAmenityAdd = (amenity: string) => {
		setSelectedAmenities((prev) => [...prev, amenity]);
	};

	useEffect(() => {
		if (state?.error) {
			toastError(state.error);
		}
	}, [state]);

	return (
		<form className="relative min-h-screen" action={action}>
			<div className="max-w-3xl mx-auto px-4 sm:px-8 pb-8 sm:pb-30">
				<PageHeader
					title="Amenities"
					description="You’ve added these to your listing so far."
					listingId={params.id as string}
				>
					<div className="flex items-center gap-2 ml-auto">
						<Button
							variant="secondary"
							className="rounded-full p-5"
							onClick={() => setIsEditing((prev) => !prev)}
						>
							{isEditing ? "Done" : "Edit"}
						</Button>
						{!isEditing && (
							<AddAmenities
								selectedAmenities={selectedAmenities}
								onAmenityAdd={handleAmenityAdd}
							/>
						)}
					</div>
				</PageHeader>
				<div className="mt-8">
					{selectedAmenities.map((amenity) => {
						const amenityDetails = ALL_AMENITIES.find(
							(a) => a.title === amenity,
						);

						const icon = amenityDetails?.icon;
						const description = amenityDetails?.description;

						return (
							<div
								key={amenity}
								className="flex items-center gap-4 p-4"
							>
								{isEditing ? (
									<RemoveAmenity
										amenity={amenity}
										icon={icon}
										amenities={amenities}
										onRemove={(amenity) =>
											setSelectedAmenities((prev) =>
												prev.filter(
													(a) => a !== amenity,
												),
											)
										}
									/>
								) : (
									icon
								)}
								<div>
									{amenity}
									{description && (
										<p className="text-sm text-muted-foreground">
											{description}
										</p>
									)}
								</div>
							</div>
						);
					})}
				</div>
			</div>
			<SaveChanges pending={pending} />
			<input
				type="hidden"
				name="amenities"
				value={selectedAmenities.join(",")}
			/>
		</form>
	);
};
