"use client";

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/custom/Input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ISO_COUNTRIES } from "@/constants/regions";
import { useActionState, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import useDebounce from "@/hooks/useDebounce";
import { useParams } from "next/navigation";
import { useCreateListing } from "@/context/CreateListingContext";
import addLocation from "@/app/actions/become-a-host/step1/addLocation";
import { initialState } from "@/types/Listing";
import { toastError } from "@/lib/toast";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { ListingMap } from "@/components/Listing/ListingMap";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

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

    const [longLat, setLongLat] = useState<[number, number] | null>(
        listing?.location?.longitude && listing?.location?.latitude
            ? [listing.location.longitude, listing.location.latitude]
            : null
    );

    useEffect(() => {
        const fetchLocationData = async () => {
            if (!debouncedAddress || !debouncedCity || !country) return;

            const data = await fetch(`https://geocode.maps.co/search?api_key=${process.env.NEXT_PUBLIC_GEOCODE_API_KEY}&street=${debouncedAddress}&city=${debouncedCity}&country=${country}`);
            const results = await data.json();

            if (results.length === 0) {
                setLongLat(null);
                toastError("Unable to find location. Please check the address and try again.");
                return;
            }

            if (results[0]?.lon && results[0]?.lat) {
                setLongLat([results[0].lon, results[0].lat]);
            }
        }

        fetchLocationData();
    }, [debouncedAddress, debouncedCity, country]);

    return (
        <form id={CREATE_LISTING_FORM_ID} action={action} className="w-full max-w-xl mt-8">
            <div className="group relative">
                <NativeSelect
                    size="lg"
                    className="w-full text-lg"
                    selectClassName="pt-3 focus-visible:ring-0 focus-visible:border-primary hover:cursor-pointer"
                    onChange={(e) => setCountry(e.target.value)}
                    value={country}
                >
                    <NativeSelectOption value=""></NativeSelectOption>
                    {Object.entries(ISO_COUNTRIES).map(([code, name]) => (
                        <NativeSelectOption key={code} value={name} className="text-base">
                            {name} - {code}
                        </NativeSelectOption>
                    ))}
                </NativeSelect>
                <label className={cn("absolute top-1/2 -translate-y-1/2 group-focus-within:top-3 group-focus-within:text-xs transition-all duration-200 ease-in-out left-4 text-sm text-muted-foreground",
                    country && "top-3 text-xs"
                )}>
                    Country / region
                </label>
            </div>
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
            <ListingMap longLat={longLat || [0, 0]} address={address} className="h-[320px]" />
            <input
                type="hidden"
                name="country"
                defaultValue={country}
            />
            <input
                type="hidden"
                name="longitude"
                defaultValue={longLat?.[0] || ""}
            />
            <input
                type="hidden"
                name="latitude"
                defaultValue={longLat?.[1] || ""}
            />
            <NextStepButton pending={pending} />
        </form>
    );
}