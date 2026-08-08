import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton"

interface PageHeaderProps {
    title: string;
    description?: string;
}

export const PageHeader = ({ title, description }: PageHeaderProps) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="lg:hidden">
                    <ReturnBackButton />
                </div>
                <h1 className="font-semibold text-3xl">{title}</h1>
            </div>
            {description && <p className="text-muted-foreground">{description}</p>}
        </div>
    );
}