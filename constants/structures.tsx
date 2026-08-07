import { barn, cabin, farm, windmill } from "@lucide/lab";
import { Building, Caravan, Castle, Coffee, Hotel, House, Icon, Sailboat, TentTree } from "lucide-react";

export const structureOptions = [
    {
        title: "House",
        icon: <House className="size-7" strokeWidth="1.5" />,
    },
    {
        title: "Apartment",
        icon: <Building className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Barn",
        icon: <Icon iconNode={barn} className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Bed & breakfast",
        icon: <Coffee className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Boat",
        icon: <Sailboat className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Cabin",
        icon: <Icon iconNode={cabin} className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Castle",
        icon: <Castle className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Camper/RV",
        icon: <Caravan className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Hotel",
        icon: <Hotel className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Farm",
        icon: <Icon iconNode={farm} className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Tent",
        icon: <TentTree className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Windmill",
        icon: <Icon iconNode={windmill} className="size-7" strokeWidth="1.5" />
    }
];