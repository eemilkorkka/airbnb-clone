import { API_URL } from "@/constants/general";
import { BookingConfirmationDTO, Listing } from "@/types/Listing";
import { PatchDocument } from "@/types/PatchDocument";
import { ListingPhoto } from "@/types/Photo";

export async function getListings(query?: string): Promise<Listing[]> {
	const response = await fetch(`${API_URL}/listings?${query}`, {
		next: { tags: ["listings"] },
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.title || "Failed to fetch listings");
	}

	return result;
}

export async function getOwnListings(bearerToken: string): Promise<Listing[]> {
	const response = await fetch(`${API_URL}/listings/me`, {
		headers: {
			Authorization: `Bearer ${bearerToken}`,
		},
		next: { tags: ["own-listings"], revalidate: 3600 },
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.title || "Failed to fetch listings");
	}

	return result;
}

export async function getListingById(listingId: string): Promise<Listing> {
	const response = await fetch(`${API_URL}/listings/${listingId}`, {
		next: { tags: [`listing-${listingId}`], revalidate: 3600 },
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.title || "Failed to fetch listing");
	}

	return result;
}

export function editListing(
	listingId: string,
	patchDocument: PatchDocument[],
	bearerToken: string,
): Promise<Response> {
	const response = fetch(`${API_URL}/listings/${listingId}/edit`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json-patch+json",
			Authorization: `Bearer ${bearerToken}`,
		},
		body: JSON.stringify(patchDocument),
	});

	return response;
}

export async function getPhotosByListingId(
	listingId: string,
): Promise<ListingPhoto[]> {
	const response = await fetch(`${API_URL}/listings/${listingId}/photos`, {
		next: { tags: [`listing-${listingId}-photos`], revalidate: 3600 },
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.title || "Failed to fetch listing photos.");
	}

	return result;
}

export async function getBookingConfirmationByListingId(
	listingId: string,
): Promise<BookingConfirmationDTO> {
	const response = await fetch(
		`${API_URL}/listings/${listingId}/book/confirmation`,
		{
			next: { tags: [`listing-${listingId}-booking-confirmation`] },
		},
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(
			result.title || "Failed to fetch booking confirmation details",
		);
	}

	return result;
}

export async function deleteListingById(
	listingId: string,
	bearerToken: string,
): Promise<Response> {
	const response = await fetch(`${API_URL}/listings/${listingId}`, {
		method: "DELETE",
		headers: {
			Authorization: `Bearer ${bearerToken}`,
		},
	});

	if (!response.ok) {
		throw new Error("Failed to delete listing");
	}

	return response;
}
