import { LoginForm } from "@/components/Login/LoginForm";
import { createClient } from "@/lib/supabase/server-client";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function LoginPage() {

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data } = await supabase.auth.getUser();

    if (data.user) {
        redirect("/")
    }

    return (
        <div className="relative flex md:bg-[url('/background.avif')] bg-cover h-screen">
            <div className="absolute inset-0 md:bg-black/40" />
            <div className="z-10 w-full flex justify-center">
                <LoginForm />
            </div>
        </div>
    );
}