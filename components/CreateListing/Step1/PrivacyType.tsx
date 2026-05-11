"use client";

import { House } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useCreateListing } from "@/context/CreateListingContext";

const placeTypes = [
    {
        title: "An entire place",
        description: "Guests have the whole place to themselves.",
        icon: <House className="size-7" strokeWidth="1.5" />
    },
    {
        title: "A room",
        description: "Guests have their own room in a home, plus access to shared spaces.",
        icon: <House className="size-7" strokeWidth="1.5" />
    },
    {
        title: "A shared room in a hostel",
        description: "Guests sleep in a shared room in a professionally managed hostel with staff onsite 24/7.",
        icon: <House className="size-7" strokeWidth="1.5" />
    }
]

export const PrivacyType = () => {

    const { privacyType, setPrivacyType } = useCreateListing();

    return (
        <div className="w-full md:w-fit mt-8 space-y-4">
            {placeTypes.map((place) => (
                <Card key={place.title} className={cn("w-full p-5 rounded-lg hover:cursor-pointer", privacyType === place.title && "border-2 border-black bg-muted-foreground/5")} onClick={() => setPrivacyType(place.title)}>
                    <div className="flex gap-4 justify-between items-center">
                        <div>
                            <CardTitle className="text-lg">{place.title}</CardTitle>
                            <CardDescription className="max-w-md">{place.description}</CardDescription>
                        </div>
                        <div>
                            {place.icon}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
}