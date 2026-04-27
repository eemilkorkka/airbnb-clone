export const Separator = ({ text = "or" }: { text?: string }) => {
    return (
        <div className="flex items-center gap-4">
            <div className="border-b w-full" />
            <span className="text-black text-sm">{text}</span>
            <div className="border-b w-full" />
        </div>
    );
}