import { API_URL } from "@/constants/general";
import { PatchDocument } from "@/types/PatchDocument";
import { CreateUserDto, User } from "@/types/User";

type Endpoint = "/optional-user-info";

export async function createUser(
	access_token: string | undefined,
	user: CreateUserDto,
): Promise<User> {
	const { id, email, firstName, lastName, dateOfBirth } = user;

	const response = await fetch(`${API_URL}/users`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${access_token}`,
		},
		body: JSON.stringify({
			id,
			email,
			firstName,
			lastName,
			dateOfBirth,
		}),
		cache: "no-store",
	});

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.title || "Failed to create user");
	}

	return result;
}

export async function getUserByEmail(email: string): Promise<Response> {
	const response = await fetch(`${API_URL}/users/${email}`, {
		cache: "no-store",
	});

	if (!response.ok && response.status !== 404) {
		throw new Error("Failed to fetch user by email");
	} else if (response.status === 404) {
		return new Response(null, { status: 404 });
	}

	return response;
}

export async function patch(
	access_token: string,
	userId: string,
	patchDocument: PatchDocument[],
	endpoint?: Endpoint,
) {
	const response = await fetch(
		`${API_URL}/users/${userId}${endpoint ?? ""}`,
		{
			method: "PATCH",
			headers: {
				"Content-Type": "application/json-patch+json",
				Authorization: `Bearer ${access_token}`,
			},
			body: JSON.stringify(patchDocument),
			cache: "no-store",
		},
	);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.title || "Failed to patch user");
	}

	return result;
}
