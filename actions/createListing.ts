"use server";

import { API_URL } from "@/constants/general";
import { createClient } from "@/lib/supabase/server-client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function createListing({ userId }: { userId: string }) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data: { session } } = await supabase.auth.getSession();

    const response = await fetch(`${API_URL}/listings`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session?.access_token}`,
        },
        body: JSON.stringify({ userId }),
    });

    const listing = await response.json();

    if (response.ok) {
        return redirect(listing.redirectUrl);
    }
}