import useDebounce from "@/hooks/useDebounce";
import { PlaceSuggestion } from "@/types/PlaceSuggestion";
import Image from "next/image";
import { MapPin } from 'lucide-react';
import { useQuery } from "@tanstack/react-query";

const suggestions = [
    {
        title: "Nearby",
        description: "Find what's around you",
        src: "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/ea5e5ee3-e9d8-48a1-b7e9-1003bf6fe850.png"
    },
    {
        title: "Paris, France",
        description: "For sights like the Eiffel Tower",
        src: "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/eb63c43e-fd0e-48f2-8cab-ef156da3bc0c.png"
    },
    {
        title: "London, United Kingdom",
        description: "For its busting night life",
        src: "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/43b6be43-d8d8-4a97-9c17-e52b6e65ce66.png"
    },
    {
        title: "Oslo, Norway",
        description: "For sights like Akershus Fortress",
        src: "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/e635d87f-7827-40b4-8695-5368b6cb9f41.png"
    },
    {
        title: "Stockholm, Sweden",
        description: "For its stunning architecture",
        src: "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/0b3135d3-9eaa-4186-ba90-a3bb16f32945.png"
    },
    {
        title: "Budapest, Hungary",
        description: "For sights like Fisherman's Bastion",
        src: "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/bc970695-dc66-46a9-962d-d582cbea0bdb.png"
    }
];

interface DestinationsProps {
    destination: string;
    onSuggestionSelect: (destination: string) => void;
}

const fetchSuggestions = async (debouncedDestination: string) => {
    const response = await fetch(`/api/places/suggest?q=${encodeURIComponent(debouncedDestination)}`, {
        method: "POST"
    });

    if (!response.ok) {
        throw new Error("Failed to fetch suggestions");
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
}

export const Destinations = ({ destination, onSuggestionSelect }: DestinationsProps) => {
    const debouncedDestination = useDebounce(destination, 300);

    const { data } = useQuery<PlaceSuggestion[]>({
        queryKey: ['suggestions', debouncedDestination],
        queryFn: () => fetchSuggestions(debouncedDestination),
        enabled: !!debouncedDestination,
    });

    return (
        <div className="p-2">
            <p className="text-sm px-2 mb-1 text-nowrap">Suggested destinations</p>
            {data ? (
                data?.map((suggestion) => (
                    <SearchSuggestion
                        key={suggestion.mapbox_id}
                        title={suggestion.name}
                        onSuggestionSelect={onSuggestionSelect}
                    />
                ))
            ) : (
                suggestions.map((suggestion) => (
                    <SearchSuggestion
                        key={suggestion.title}
                        title={suggestion.title}
                        description={suggestion.description}
                        src={suggestion.src}
                        onSuggestionSelect={onSuggestionSelect}
                    />
                ))
            )}
        </div>
    );
}

interface SearchSuggestionProps {
    title: string;
    description?: string | undefined;
    src?: string | undefined;
    onSuggestionSelect: (destination: string) => void;
}

const SearchSuggestion = ({ title, description, src, onSuggestionSelect }: SearchSuggestionProps) => {
    return (
        <div
            className="flex gap-4 items-center rounded-xl hover:bg-muted-foreground/10 p-2 hover:cursor-pointer"
            onClick={() => onSuggestionSelect(title)}
        >
            {src ? (
                <Image
                    src={src}
                    width={56}
                    height={56}
                    alt={title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="rounded-lg"
                />
            ) : (
                <div className="shrink-0 w-[56px] h-[56px] bg-muted-foreground/10 rounded-lg flex items-center justify-center">
                    <MapPin className="size-8 text-black" strokeWidth={1} />
                </div>
            )}
            <div>
                <p className="font-semibold">{title}</p>
                {description && <p className="text-muted-foreground">{description}</p>}
            </div>
        </div>
    );
}