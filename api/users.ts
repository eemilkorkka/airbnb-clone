import { API_URL } from "@/constants/general";
import { PatchDocument } from "@/types/PatchDocument";
import { CreateUserDto } from "@/types/User";

type endpoint = "/optional-user-info";

export async function createUser(access_token: string | undefined, user: CreateUserDto): Promise<Response> {
    const { id, email, firstName, lastName, dateOfBirth } = user;

    const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${access_token}`
        },
        body: JSON.stringify({
            id,
            email,
            firstName,
            lastName,
            dateOfBirth,
        })
    });

    return response;
}

export async function getUserByEmail(email: string): Promise<Response> {
    const response = await fetch(`${API_URL}/users/${email}`);
    return response;
}

export async function patch(
    access_token: string,
    userId: string,
    patchDocument: PatchDocument[],
    endpoint?: endpoint,
): Promise<Response> {
    const response = await fetch(`${API_URL}/users/${userId}${endpoint ?? ""}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json-patch+json",
            "Authorization": `Bearer ${access_token}`
        },
        body: JSON.stringify(patchDocument),
    });

    return response;
}
