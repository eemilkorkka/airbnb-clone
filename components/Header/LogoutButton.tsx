"use client";

import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/useUser";
import { getQueryClient } from "@/lib/getQueryClient";
import { createClient } from "@/lib/supabase/browser-client";
import { useRouter } from "next/navigation";

const supabase = createClient();
const queryClient = getQueryClient();

export const LogoutButton = () => {
    const router = useRouter();
    const { data: user } = useUser();
    
    const logOut = async () => {
        await supabase.auth.signOut();
        queryClient.invalidateQueries({ queryKey: ["authenticated-user" ]});
        router.push("/login");
    }

    if (!user) return (
        <Button variant="ghost" className="justify-start" onClick={() => router.push("/login")}>Login or signup</Button>
    );

    return (
        <Button variant="ghost" className="justify-start" onClick={logOut}>
            Log out
        </Button>
    );
}