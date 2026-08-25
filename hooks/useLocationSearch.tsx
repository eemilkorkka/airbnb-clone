"use client";

import { useQuery } from "@tanstack/react-query";
import useDebounce from "./useDebounce";

export const useLocationSearch = (
	country: string,
	address: string,
	city: string,
) => {
	const debouncedAddress = useDebounce(address, 500);
	const debouncedCity = useDebounce(city, 500);

	const { data } = useQuery({
		queryFn: async () => {
			const response = await fetch(
				`/api/location/search?street=${debouncedAddress}&city=${debouncedCity}&country=${country}`,
			);

			if (!response.ok) {
				throw new Error("Failed to fetch location data");
			}

			return await response.json();
		},
		queryKey: ["location", debouncedAddress, debouncedCity, country],
	});

	return data;
};
