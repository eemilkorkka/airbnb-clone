export default function EditProfileLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="flex min-h-screen">
            {children}
        </div>
    );
}