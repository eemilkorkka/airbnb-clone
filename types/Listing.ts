import { ListingPhoto } from "./Photo";
import { User } from "./User";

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
    location: Location;
    host: User;
    beds: number;
    bathrooms: number;
    guests: number;
    amenities: string[];
    photos: ListingPhoto[];
    title: string;
    description: string;
    priceWeekday: number;
    priceWeekend: number;
    isCompleted: boolean;
    createdAt: string;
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

export type ListingMutationResponse = {
    success: boolean;
    error?: string;
    redirectUrl?: string;
    photoUrls?: string[];
} | undefined;

export type BookingConfirmationDTO = {
    priceWeekday: number;
    priceWeekend: number;
    title: string;
    coverPhotoUrl: string;
    country: string;
    city: string;
    address: string;
}