import { useUser } from '@/hooks/useUser';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { SearchInput } from '@/components/ui/search-input';
import { Language, LANGUAGES } from '@/types/Languages';
import { Checkbox } from '@/components/ui/checkbox';

export const LanguagesSelection = () => {
    const { data: user } = useUser();
    const [search, setSearch] = useState("");
    const [selectedLanguages, setSelectedLanguages] = useState<Language[]>(user?.optionalUserInfo?.languages ? user.optionalUserInfo.languages : []);

    const handleSearchChange = (value: string) => {
        setSearch(value);
    }

    const handleLanguageToggle = (language: Language) => {
        setSelectedLanguages(prev => {
            if (prev.includes(language)) {
                return prev.filter(lang => lang !== language);
            } else {
                return [...prev, language];
            }
        });
    }

    return (
        <div className="max-h-100 overflow-y-auto overflow-x-hidden">
            <SearchInput placeholder="Search for a language" value={search} onChange={handleSearchChange} />
            <div className="mt-4">
                {LANGUAGES.map(language => (
                    <div key={language} className={cn("flex items-center justify-between gap-2 py-6 border-b",
                        language.toLowerCase().includes(search.toLowerCase()) ? "flex" : "hidden"
                    )}>
                        <span className="text-base">{language}</span>
                        <Checkbox
                            checked={selectedLanguages.includes(language)}
                            className="w-5 h-5 hover:cursor-pointer"
                            value={language}
                            onCheckedChange={() => handleLanguageToggle(language)}
                        />
                    </div>
                ))}
            </div>
            <input type="hidden" name="languages" value={selectedLanguages.join(",")} />
        </div>
    );
}