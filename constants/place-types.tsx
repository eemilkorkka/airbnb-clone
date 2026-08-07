import { DoorClosed, House } from "lucide-react";

export const placeTypes = [
    {
        title: "An entire place",
        description: "Guests have the whole place to themselves.",
        icon: <House className="size-7" strokeWidth="1.5" />
    },
    {
        title: "A room",
        description: "Guests have their own room in a home, plus access to shared spaces.",
        icon: <DoorClosed className="size-7" strokeWidth="1.5" />
    },
    {
        title: "A shared room in a hostel",
        description: "Guests sleep in a shared room in a professionally managed hostel with staff onsite 24/7.",
        icon: <House className="size-7" strokeWidth="1.5" />
    }
];