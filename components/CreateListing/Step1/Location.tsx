"use client";

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/Input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ISO_COUNTRIES } from "@/constants/regions";
import { use, useActionState, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { BottomNavigation } from "../BottomNavigation";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { MapControls, Map, MapMarker, MarkerContent, MarkerPopup } from "@/components/ui/map";
import useDebounce from "@/hooks/useDebounce";
import { Home } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useCreateListing } from "@/context/CreateListingContext";
import addLocation from "@/app/actions/become-a-host/addLocation";
import { initialState } from "@/types/Listing";
import { toastError } from "@/lib/toast";

export const Location = () => {
    const listingPromise = useCreateListing();
    const listing = use(listingPromise);
    const router = useRouter();
    const params = useParams();

    const addLocationAction = addLocation.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addLocationAction, initialState);

    const [country, setCountry] = useState(listing.location?.country ?? "");
    const [address, setAddress] = useState(listing.location?.address ?? "");
    const [city, setCity] = useState(listing.location?.city ?? "");
    const debouncedAddress = useDebounce(address, 500);
    const debouncedCity = useDebounce(city, 500);
    
    const [longLat, setLongLat] = useState<[number, number] | null>(
        listing.location?.longitude && listing.location?.latitude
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

    useEffect(() => {
        if (state.success && state.redirectUrl) {
            router.push(state.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (state.error) {
            toastError(state.error);
        }
    }, [state]);

    return (
        <form action={action} className="w-full max-w-xl mt-8">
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
            <Card className="h-[320px] p-0 overflow-hidden">
                <Map key={longLat?.toString()} center={longLat || [-74.006, 40.7128]} zoom={11}>
                    <MapControls />
                    {longLat && (
                        <MapMarker longitude={longLat[0]} latitude={longLat[1]}>
                            <MarkerContent>
                                <div className="flex items-center justify-center bg-airbnb size-12 rounded-full border-2 border-white shadow-lg">
                                    <Home className="text-white" />
                                </div>
                            </MarkerContent>
                            <MarkerPopup>
                                <div className="space-y-1">
                                    <p className="text-foreground font-medium">{address}</p>
                                    <p className="text-muted-foreground text-xs">
                                        {longLat[1]}, {longLat[0]}
                                    </p>
                                </div>
                            </MarkerPopup>
                        </MapMarker>
                    )}
                </Map>
            </Card>
            <BottomNavigation />
        </form>
    );
}