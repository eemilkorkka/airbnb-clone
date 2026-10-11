// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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