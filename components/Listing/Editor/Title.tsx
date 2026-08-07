"use client";

import addTitle from "@/app/actions/become-a-host/step2/addTitle";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";
import { SaveChanges } from "./SaveChanges";

export const Title = ({ title }: { title: string }) => {
    const params = useParams();
    const [titleValue, setTitleValue] = useState(title);

    const addTitleAction = addTitle.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addTitleAction, {
        success: false,
        error: ""
    });

    return (
        <form action={action} className="relative w-full h-full flex flex-col justify-center">
            <div className="max-w-3xl mx-auto space-y-8">
                <p className="text-sm text-muted-foreground text-center">
                    <span className="font-bold text-zinc-500">{titleValue.length}/50</span> available
                </p>
                <textarea
                    name="title"
                    value={titleValue}
                    onChange={(e) => setTitleValue(e.target.value)}
                    rows={4}
                    maxLength={50}
                    className="text-4xl font-semibold text-center w-full focus:outline-none resize-none"
                />
            </div>
            <SaveChanges pending={pending} />
        </form>
    );
}