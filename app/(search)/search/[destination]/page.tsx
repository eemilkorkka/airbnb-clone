export default async function SearchPage({ 
    params,
    searchParams 
}: { 
    params: { destination: string },
    searchParams: { [key: string]: string | string[] | undefined } 
}) {
    const { destination } = await params;
    const { "check-in": checkInParam, "check-out": checkOutParam } = await searchParams;

    return (
        <div>
            <p>{decodeURIComponent(destination)}</p>
        </div>
    );
}