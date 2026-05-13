import { ViewTransition } from "react";
import { PrivacyType } from "@/components/CreateListing/Step1/PrivacyType";

export default function PrivacyTypePage() {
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
            <h1 className="text-3xl font-semibold">What type of place will guests have?</h1>
            <PrivacyType />
        </ViewTransition>
    );
}