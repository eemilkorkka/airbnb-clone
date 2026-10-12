import { API_URL } from "@/constants/general";

export async function deletePhotoByURL(photoURL: string, bearerToken: string): Promise<Response> {
    const response = await fetch(`${API_URL}/photos?url=${encodeURIComponent(photoURL)}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${bearerToken}`
        },
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error(`Failed to delete photo: ${response.statusText}`);
    }

    return response;
}