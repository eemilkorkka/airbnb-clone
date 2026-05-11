import { getUser } from "@/lib/user";
import { redirect } from "next/navigation";

export default async function PastTripsPage() {
    const user = await getUser();

    if (!user) {
        redirect("/login");
    }

    return (
        <div>
            yes
        </div>
    );
}