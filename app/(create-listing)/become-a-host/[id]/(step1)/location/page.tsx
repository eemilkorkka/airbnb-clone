import { ViewTransition } from "react";
import { Location } from "@/components/CreateListing/Step1/Location";

export default function LocationPage() {
    return (
        <ViewTransition
            enter={{
                "nav-forward": "nav-forward",
                "nav-back": "nav-back",
                default: "none",
            }}
            exit={{
                "nav-forward": "nav-forward",
                "nav-back": "nav-back",
                default: "none",
            }}
            default="none"
        >
            <div className="space-y-2">
                <h1 className="text-3xl font-semibold">Where is your place located?</h1>
                <p className="text-lg text-muted-foreground">Your address is only shared with guests after they've made a reservation.</p>
            </div>
            <Location />
        </ViewTransition>
    );
}