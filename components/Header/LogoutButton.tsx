"use client";

import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/useUser";
import { getQueryClient } from "@/lib/getQueryClient";
import { createClient } from "@/lib/supabase/browser-client";
import { useRouter } from "next/navigation";

const supabase = createClient();

export const LogoutButton = () => {
    const router = useRouter();
    const { data: user } = useUser();
    const queryClient = getQueryClient();
    
    const logOut = async () => {
        await supabase.auth.signOut();
        queryClient.invalidateQueries({ queryKey: ["authenticated-user" ]});
        router.refresh();
        router.push("/login");
    }

    if (!user) return (
        <Button variant="ghost" className="justify-start rounded-none py-4.5 px-5 w-full" onClick={() => router.push("/login")}>Login or signup</Button>
    );

    return (
        <Button variant="ghost" className="justify-start rounded-none py-4.5 px-5 w-full" onClick={logOut}>
            Log out
        </Button>
    );
}