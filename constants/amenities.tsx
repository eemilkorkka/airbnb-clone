import { 
    AlarmSmoke, 
    BriefcaseMedical, 
    CarFront, 
    FireExtinguisher, 
    Icon, 
    Microwave, 
    ParkingMeter, 
    Snowflake, 
    Tv, 
    WashingMachine, 
    Wifi 
} from "lucide-react";

import { deskLamp } from '@lucide/lab';

export const GUEST_FAVORITES = [
    {
        title: "Wifi",
        icon: <Wifi className="size-7" strokeWidth="1.5" />
    },
    {
        title: "TV",
        icon: <Tv className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Kitchen",
        icon: <Microwave className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Washer",
        icon: <WashingMachine className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Free parking on premises",
        icon: <CarFront className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Paid parking on premises",
        icon: <ParkingMeter className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Air conditioning",
        icon: <Snowflake className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Dedicated workspace",
        icon: <Icon iconNode={deskLamp} className="size-7" strokeWidth="1.5" />
    }
];

export const SAFETY_ITEMS = [
    {
        title: "Smoke alarm",
        icon: <AlarmSmoke className="size-7" strokeWidth="1.5" />
    },
    {
        title: "First aid kit",
        icon: <BriefcaseMedical className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Fire extinguisher",
        icon: <FireExtinguisher className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Carbon monoxide alarm",
        icon: <AlarmSmoke className="size-7" strokeWidth="1.5" />
    }
];

export const ALL_AMENITIES = [...GUEST_FAVORITES, ...SAFETY_ITEMS];
