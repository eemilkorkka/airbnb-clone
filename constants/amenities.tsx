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
	Wifi,
} from "lucide-react";

import { deskLamp } from "@lucide/lab";

type Amenity = {
	title: string;
	icon: React.ReactNode;
	description?: string;
};

export const GUEST_FAVORITES: Amenity[] = [
	{
		title: "Wifi",
		icon: <Wifi className="size-7 shrink-0" strokeWidth="1.5" />,
		description:
			"Wireless technology that lets devices connect to the internet",
	},
	{
		title: "TV",
		icon: <Tv className="size-7 shrink-0" strokeWidth="1.5" />,
		description: "A device for watching television",
	},
	{
		title: "Kitchen",
		icon: <Microwave className="size-7 shrink-0" strokeWidth="1.5" />,
		description:
			"A space for cooking meals that includes at least a refrigerator, oven, and stovetop",
	},
	{
		title: "Washer",
		icon: <WashingMachine className="size-7 shrink-0" strokeWidth="1.5" />,
		description: "A machine for washing clothes and other textiles",
	},
	{
		title: "Free parking on premises",
		icon: <CarFront className="size-7 shrink-0" strokeWidth="1.5" />,
	},
	{
		title: "Paid parking on premises",
		icon: <ParkingMeter className="size-7 shrink-0" strokeWidth="1.5" />,
	},
	{
		title: "Air conditioning",
		icon: <Snowflake className="size-7 shrink-0" strokeWidth="1.5" />,
		description: "A system for cooling and dehumidifying indoor air",
	},
	{
		title: "Dedicated workspace",
		icon: (
			<Icon
				iconNode={deskLamp}
				className="size-7 shrink-0"
				strokeWidth="1.5"
			/>
		),
		description: "A designated area for work or study",
	},
];

export const SAFETY_ITEMS: Amenity[] = [
	{
		title: "Smoke alarm",
		icon: <AlarmSmoke className="size-7 shrink-0" strokeWidth="1.5" />,
	},
	{
		title: "First aid kit",
		icon: (
			<BriefcaseMedical className="size-7 shrink-0" strokeWidth="1.5" />
		),
	},
	{
		title: "Fire extinguisher",
		icon: (
			<FireExtinguisher className="size-7 shrink-0" strokeWidth="1.5" />
		),
	},
	{
		title: "Carbon monoxide alarm",
		icon: <AlarmSmoke className="size-7 shrink-0" strokeWidth="1.5" />,
	},
];

export const ALL_AMENITIES = [...GUEST_FAVORITES, ...SAFETY_ITEMS];
