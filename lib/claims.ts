import "server-only";

import { cookies } from "next/headers";
import { createClient } from "./supabase/server-client";

export async function getClaims() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data } = await supabase.auth.getClaims();

    return data;
}