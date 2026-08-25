"use client";

import { useActionState, useEffect, useState } from "react";
import ListingMap from "../../Map/ListingMap";
import { PageHeader } from "../PageHeader";
import { SaveChanges } from "../SaveChanges";
import { initialState, Location as LocationType } from "@/types/Listing";
import { NativeSelect } from "@/components/ui/custom/NativeSelect";
import { NativeSelectOption } from "@/components/ui/native-select";
import { ISO_COUNTRIES } from "@/constants/regions";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/custom/Input";
import useDebounce from "@/hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import addLocation from "@/app/actions/become-a-host/step1/addLocation";
import { toastError } from "@/lib/toast";

export const Location = ({ locationData }: { locationData: LocationType }) => {
	const [country, setCountry] = useState(locationData.country ?? "");
	const [address, setAddress] = useState(locationData.address ?? "");
	const [city, setCity] = useState(locationData.city ?? "");
	const debouncedAddress = useDebounce(address, 500);
	const debouncedCity = useDebounce(city, 500);

	const { data } = useQuery({
		queryFn: async () => {
			const response = await fetch(
				`/api/location/search?street=${debouncedAddress}&city=${debouncedCity}&country=${country}`,
			);
			return await response.json();
		},
		queryKey: ["location", debouncedAddress, debouncedCity, country],
	});

	const longitude = data?.[0]?.lon
		? parseFloat(data[0].lon)
		: (locationData.longitude ?? 0);
	const latitude = data?.[0]?.lat
		? parseFloat(data[0].lat)
		: (locationData.latitude ?? 0);

	const addLocationAction = addLocation.bind(null, locationData.listingId);
	const [state, action, pending] = useActionState(
		addLocationAction,
		initialState,
	);

	useEffect(() => {
		if (state?.error) {
			toastError(state.error);
		}
	}, [state]);

	return (
		<form action={action} className="relative min-h-screen">
			<div className="max-w-3xl mx-auto px-8">
				<PageHeader title="Location" />
				<div className="mt-12 space-y-4">
					<ListingMap
						key={`${longitude},${latitude}`}
						longLat={[longitude, latitude]}
						address={locationData.address}
						className="h-80"
					/>
					<NativeSelect
						placeholder="Country / region"
						value={country}
						onChange={(e) => setCountry(e.target.value)}
					>
						{Object.entries(ISO_COUNTRIES).map(([code, name]) => (
							<NativeSelectOption
								key={code}
								value={name}
								className="text-base"
							>
								{name} - {code}
							</NativeSelectOption>
						))}
					</NativeSelect>
					<FieldGroup className="mt-4">
						<Field>
							<Input
								type="text"
								name="address"
								label="Street address"
								value={address}
								onChange={(e) => setAddress(e.target.value)}
							/>
						</Field>
						<Field>
							<Input
								type="text"
								name="city"
								label="City"
								value={city}
								onChange={(e) => setCity(e.target.value)}
							/>
						</Field>
					</FieldGroup>
				</div>
			</div>
			<input type="hidden" name="country" defaultValue={country} />
			<input
				type="hidden"
				name="longitude"
				defaultValue={longitude || ""}
			/>
			<input
				type="hidden"
				name="latitude"
				defaultValue={latitude || ""}
			/>
			<SaveChanges pending={pending} />
		</form>
	);
};
