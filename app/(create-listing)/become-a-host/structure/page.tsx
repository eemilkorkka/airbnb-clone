import { ViewTransition } from "react";
import { Structure } from "@/components/CreateListing/Step1/Structure";

export default function StructurePage() {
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
            <h1 className="text-3xl font-semibold">Which of these best describes your place?</h1>
            <Structure />
        </ViewTransition>
    );
}