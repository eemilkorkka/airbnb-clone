import "server-only";

import { cookies } from "next/headers";
import { createClient } from "./supabase/server-client";

export async function getSession() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data: { session } } = await supabase.auth.getSession();

    return session;
}