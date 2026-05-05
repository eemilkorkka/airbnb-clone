import { API_URL } from "@/constants";
import { CreateUserDto } from "@/types/User";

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

