export const initialState = {
    success: false,
    error: "",
    redirectUrl: ""
}

export const uploadPhotosInitialState = {
    success: false,
    error: "",
    photoUrls: [] as string[],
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
    amenities: string[];
    photos: Photo[];
    title: string;
    description: string;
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

type Photo = {
    id: string;
    listingId: string;
    url: string;
}