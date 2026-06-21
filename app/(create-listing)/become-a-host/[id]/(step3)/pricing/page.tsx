import { PricingForm } from "@/components/CreateListing/Step3/PricingForm";
import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";
import { ViewTransition } from "react";

export default async function PricingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    if (!user.user_metadata.has_onboarded) {
        redirect("/onboarding");
    }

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
            <div className="h-full space-y-6">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold">Now, set your prices</h1>
                    <p className="text-lg text-muted-foreground">These suggestions are based on guest demand for similar listings.</p>
                </div>
                <PricingForm />
            </div>
        </ViewTransition>
    );
}