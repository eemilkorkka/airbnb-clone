export const initialState = {
    success: false,
    error: "",
    redirectUrl: ""
}

export type Listing = {
    id: string;
    userId: string;
    structure: string;
    privacyType: string;
    location: Location | null;
    beds: number;
    bathrooms: number;
    guests: number;
}

type Location = {
    id: string;
    listingId: string;
    country: string;
    city: string;
    address: string;
    latitude: number;
    longitude: number;
}