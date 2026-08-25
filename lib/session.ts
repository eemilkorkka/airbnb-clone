import "server-only";

import { cookies } from "next/headers";
import { createClient } from "./supabase/server-client";
import { cache } from "react";

export const getSession = cache(async () => {
	const cookieStore = await cookies();
	const supabase = createClient(cookieStore);
	const {
		data: { session },
	} = await supabase.auth.getSession();

	return session;
});
