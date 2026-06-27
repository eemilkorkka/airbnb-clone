import { Listing } from "./Listing";

export type Reservation = {
    id: string;
    listingId: string;
    userId: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    adults: number;
    children: number;
    infants: number;
    listing?: Listing;
    createdAt: Date;
    updatedAt?: Date;
}

export type CreateReservationDTO = {
    listingId: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    adults: number;
    children: number;
    infants: number;
}