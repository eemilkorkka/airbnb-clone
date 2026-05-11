import { ViewTransition } from "react";

export default function StandOut() {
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
            <div className="flex flex-col-reverse lg:flex-row items-center">
                <div>
                    <div className="space-y-2">
                        <p>Step 2</p>
                        <h1 className="text-3xl lg:text-5xl font-semibold">Make your place stand out</h1>
                    </div>
                    <p className="text-lg max-w-lg mt-6">
                        In this step, you’ll add some of the amenities your place offers,
                        plus 5 or more photos. Then, you’ll create a title and description.
                    </p>
                </div>
                <div>
                    <video
                        src="https://stream.media.muscache.com/H0101WTUG2qWbyFhy02jlOggSkpsM9H02VOWN52g02oxhDVM.mp4?v_q=high"
                        autoPlay
                        muted
                    />
                </div>
            </div>
        </ViewTransition>
    );
}