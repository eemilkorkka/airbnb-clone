"use client";

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/custom/Input";
import { NativeSelectOption } from "@/components/ui/native-select";
import { NativeSelect } from "@/components/ui/custom/NativeSelect";
import { ISO_COUNTRIES } from "@/constants/regions";
import { useActionState, useState } from "react";
import { Separator } from "@/components/ui/separator";
import useDebounce from "@/hooks/useDebounce";
import { useParams } from "next/navigation";
import { useCreateListing } from "@/context/CreateListingContext";
import addLocation from "@/app/actions/become-a-host/step1/addLocation";
import { initialState } from "@/types/Listing";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";
import { useQuery } from "@tanstack/react-query";
import ListingMap from "@/components/Listing/Map/ListingMap";

export const Location = () => {
    const { listing } = useCreateListing();
    const params = useParams();

    const addLocationAction = addLocation.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addLocationAction, initialState);
    useFormStateRedirect(state);

    const [country, setCountry] = useState(listing?.location?.country ?? "");
    const [address, setAddress] = useState(listing?.location?.address ?? "");
    const [city, setCity] = useState(listing?.location?.city ?? "");
    const debouncedAddress = useDebounce(address, 500);
    const debouncedCity = useDebounce(city, 500);

    const { data } = useQuery({
        queryFn: async () => {
            const response = await fetch(`/api/location/search?street=${debouncedAddress}&city=${debouncedCity}&country=${country}`);
            return await response.json();
        },
        queryKey: ["location", debouncedAddress, debouncedCity, country],
    });

    const longitude = data?.[0]?.lon ? parseFloat(data[0].lon) : listing?.location?.longitude ?? 0;
    const latitude = data?.[0]?.lat ? parseFloat(data[0].lat) : listing?.location?.latitude ?? 0;

    return (
        <form id={CREATE_LISTING_FORM_ID} action={action} className="w-full max-w-xl mt-8">
            <NativeSelect
                placeholder="Country / region"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
            >
                {Object.entries(ISO_COUNTRIES).map(([code, name]) => (
                    <NativeSelectOption key={code} value={name} className="text-base">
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
            <Separator className="my-8" />
            <ListingMap
                key={`${longitude},${latitude}`}
                longLat={[longitude, latitude]}
                address={address}
                className="h-[320px]"
            />
            <input
                type="hidden"
                name="country"
                defaultValue={country}
            />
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
            <NextStepButton pending={pending} />
        </form>
    );
}