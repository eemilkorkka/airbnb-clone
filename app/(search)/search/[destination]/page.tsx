import { Suspense } from "react";

export default function SearchPage({
    params,
    searchParams,
}: {
    params: Promise<{ destination: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    return (
        <Suspense fallback={null}>
            <SearchContent params={params} searchParams={searchParams} />
        </Suspense>
    );
}

async function SearchContent({
    params,
    searchParams,
}: {
    params: Promise<{ destination: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const { destination } = await params;
    const { "check-in": checkInParam, "check-out": checkOutParam } = await searchParams;

    return (
        <div>
            <p>{decodeURIComponent(destination)}</p>
        </div>
    );
}