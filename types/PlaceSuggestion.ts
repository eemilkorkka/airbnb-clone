export type PlaceSuggestion = {
    context: {
        country?: {
            country_code: string;
            name: string;
        } | undefined;
    },
    mapbox_id: string;
    name: string;
}