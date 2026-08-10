import "server-only";

import { cookies } from "next/headers";
import { createClient } from "./supabase/server-client";
import { cache } from "react";
import { redirect } from "next/dist/client/components/navigation";

export const getClaims = cache(async () => {
	const cookieStore = await cookies();
	const supabase = createClient(cookieStore);
	const { data } = await supabase.auth.getClaims();

	return data;
});

export const requireUser = async () => {
	const claims = await getClaims();

	if (!claims?.claims) {
		redirect("/login");
	}

	if (!claims.claims.user_metadata?.has_onboarded) {
		redirect("/onboarding");
	}

	return claims.claims;
};
