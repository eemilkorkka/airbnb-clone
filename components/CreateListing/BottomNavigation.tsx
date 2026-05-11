"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { usePathname, useRouter } from "next/navigation";
import { startTransition } from "react";

const steps = [
    {
        id: 0,
        paths: [
            "/about-your-place",
            "/structure",
            "/privacy-type",
            //"/location",
            //"/floor-plan"
        ]
    },
    {
        id: 1,
        paths: [
            "/stand-out",
            "/amenities",
            "/photos"
        ]
    }
]

export const BottomNavigation = () => {
    const router = useRouter();
    const pathname = usePathname();
    const currentPath = `/${pathname.split("/").slice(-1)[0]}`;

    const currentStepIndex = steps.findIndex(step => 
        step.paths.includes(currentPath)
    );

    const activeStepIndex = currentStepIndex === -1 ? 0 : currentStepIndex;
    const pathsArray = steps[activeStepIndex].paths;
    const currentPathIndex = pathsArray.indexOf(currentPath);
    
    const handleNextClick = () => {
        if (currentPathIndex === pathsArray.length - 1) {
            const nextStep = steps[activeStepIndex + 1];

            if (nextStep) {
                startTransition(() => {
                    router.push(`/become-a-host/${nextStep.paths[0]}`, { transitionTypes: ["nav-forward"] });
                });
            }
        } else {
            startTransition(() => {
                router.push(`/become-a-host/${pathsArray[currentPathIndex + 1]}`, { transitionTypes: ["nav-forward"] });
            });
        }
    }

    const handleBackClick = () => {
        if (currentPathIndex === 0) {
            const nextStep = steps[activeStepIndex - 1];

            if (nextStep) {
                startTransition(() => {
                    router.push(`/become-a-host/${nextStep.paths[nextStep.paths.length - 1]}`, { transitionTypes: ["nav-back"] });
                });
            }
        } else {
            startTransition(() => {
                router.push(`/become-a-host/${pathsArray[currentPathIndex - 1]}`, { transitionTypes: ["nav-back"] });
            });
        }
    }

    return (
        <div className="fixed bottom-0 p-10 w-full bg-background">
            <div className="flex gap-6">
                {steps.map((step, index) => {
                    const pathsArray = step.paths;

                    let value = 0;

                    if (index < activeStepIndex) {
                        value = 100;
                    } else if (index === activeStepIndex) {
                        // First paths will not be counted towards the progress, so we decrement by 1.
                        const currentPathIndex = pathsArray.indexOf(currentPath) - 1;

                        value = ((currentPathIndex + 1) / pathsArray.length) * 100;
                    }

                    return (
                        <Progress key={step.id} value={value} className="w-full mb-4" />
                    );
                })}
            </div>
            <div className="flex justify-between">
                <Button variant="ghost" className="py-5 px-4" onClick={handleBackClick}>Back</Button>
                <Button className="py-5 px-8" onClick={handleNextClick}>Next</Button>
            </div>
        </div>
    );
}