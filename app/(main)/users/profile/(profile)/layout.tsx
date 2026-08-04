import { ProfileNavLink } from "@/components/Profile/ProfileNavLink";
import { OwnAvatar } from "@/components/User/OwnAvatar";
import Image from "next/image";
import briefcase from "../../../../../public/airbnb/briefcase.avif";

export default function OwnProfileLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="flex h-[90vh]">
            <aside className="hidden md:flex justify-center w-[45%] border-r px-12">
                <nav className="py-9 space-y-6 w-fit">
                    <h1 className="text-3xl font-semibold">Profile</h1>
                    <div>
                        <ProfileNavLink
                            href="/users/profile/about"
                            text="About"
                            icon={<OwnAvatar />}
                            activePaths={["/users/profile/about", "/users/profile"]}
                        />
                        <ProfileNavLink
                            href="/users/profile/past-trips"
                            text="Past trips"
                            icon={<Image
                                src={briefcase}
                                alt="Briefcase"
                                width={50}
                                height={50}
                            />}
                            activePaths={["/past-trips"]}
                            className="gap-4"
                        />
                    </div>
                </nav>
            </aside>
            <section className="w-full px-8 2xl:px-40 py-9">
                {children}
            </section>
        </div>
    );
}