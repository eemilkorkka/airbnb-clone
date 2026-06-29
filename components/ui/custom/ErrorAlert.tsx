import { TriangleAlert } from "lucide-react";

export const ErrorAlert = ({ error }: { error: string }) => {
    return (
        <div className="flex items-center gap-4 bg-destructive/10 border border-destructive/50 p-4 rounded-md">
            <TriangleAlert className="text-destructive/70" />
            <p>{error}</p>
        </div>
    );
}