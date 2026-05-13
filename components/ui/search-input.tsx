import { Search } from "lucide-react";
import { Input } from "./input";

interface SearchInputProps {
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
}

export const SearchInput = ({ placeholder, value, onChange }: SearchInputProps) => {
    return (
        <div className="group relative">
            <Input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="focus-visible:ring-0 border-zinc-300 focus-visible:border-primary py-5 rounded-full px-10 bg-muted-foreground/10"
            />
            <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2" stroke="gray" />
        </div>
    );
}