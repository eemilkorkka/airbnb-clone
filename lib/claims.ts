import "server-only";

import { cookies } from "next/headers";
import { createClient } from "./supabase/server-client";
import { cache } from "react";

export const getClaims = cache(async () => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data } = await supabase.auth.getClaims();

    return data;
});
