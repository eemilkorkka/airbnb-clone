interface FooterSectionProps {
    title: string;
    items: string[];
}

export const FooterSection = ({ title, items }: FooterSectionProps) => {
    return (
        <div className="flex-1 flex flex-col gap-4 py-4 lg:py-0">
            <h3 className="font-medium">{title}</h3>
            <ul className="flex flex-col gap-4">
                {items.map((item, index) => (
                    <li key={index} className="hover:underline hover:cursor-pointer text-zinc-800 w-fit">{item}</li>
                ))}
            </ul>
        </div>
    );
}