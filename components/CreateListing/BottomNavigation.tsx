"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useCreateListing } from "@/context/CreateListingContext";
import { useParams, usePathname, useRouter } from "next/navigation";
import { startTransition } from "react";

const steps = [
    {
        id: 0,
        paths: [
            "/about-your-place",
            "/structure",
            "/privacy-type",
            "/location",
            "/floor-plan"
        ]
    },
    {
        id: 1,
        paths: [
            "/stand-out",
            "/amenities",
            "/photos",
            "/title",
            "/description"
        ]
    },
    {
        id: 2,
        paths: [
            "/finish-setup",
            "/pricing"
        ]
    }
];

export const BottomNavigation = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const { selectedPhotos } = useCreateListing();
    const currentPath = `/${pathname.split("/").slice(-1)[0]}`;

    const currentStepIndex = steps.findIndex(step => 
        step.paths.includes(currentPath)
    );

    const activeStepIndex = currentStepIndex === -1 ? 0 : currentStepIndex;
    const pathsArray = steps[activeStepIndex].paths;
    const currentPathIndex = pathsArray.indexOf(currentPath);

    const handleNextClick = () => {
        const form = document.getElementById("create-listing-form") as HTMLFormElement | null;

        if (form) {
            form.requestSubmit();
        } else {
            const nextPath = pathsArray[currentPathIndex + 1];

            if (nextPath) {
                startTransition(() => {
                    router.push(`/become-a-host/${params.id}${nextPath}`, { transitionTypes: ["nav-forward"] });
                });
            }
        }
    }

    const handleBackClick = () => {
        if (currentPathIndex === 0) {
            const nextStep = steps[activeStepIndex - 1];

            if (nextStep) {
                startTransition(() => {
                    router.push(`/become-a-host/${params.id}/${nextStep.paths[nextStep.paths.length - 1]}`, { transitionTypes: ["nav-back"] });
                });
            }
        } else {
            startTransition(() => {
                router.push(`/become-a-host/${params.id}/${pathsArray[currentPathIndex - 1]}`, { transitionTypes: ["nav-back"] });
            });
        }
    }

    return (
        <div className="fixed left-0 bottom-0 p-10 w-full bg-background z-20">
            <div className="flex gap-6">
                {steps.map((step, index) => {
                    const pathsArray = step.paths;

                    let value = 0;

                    if (index < activeStepIndex) {
                        value = 100;
                    } else if (index === activeStepIndex) {
                        // First paths will not be counted towards the progress, so we slice.
                        const currentPathIndex = pathsArray.slice(1).indexOf(currentPath);

                        value = ((currentPathIndex + 1) / pathsArray.length) * 100;
                    }

                    return (
                        <Progress key={step.id} value={value} className="w-full mb-4" />
                    );
                })}
            </div>
            <div className="flex justify-between">
                <Button variant="ghost" className="py-5 px-4" onClick={handleBackClick}>Back</Button>
                <Button disabled={currentPath === "/photos" && selectedPhotos.length < 5} className="py-5 px-8" onClick={handleNextClick}>Next</Button>
            </div>
        </div>
    );
}