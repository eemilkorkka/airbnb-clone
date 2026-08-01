export default async function SearchPage({ params }: { params: { destination: string } }) {
    const { destination } = await params;

    return (
        <div>
            <p>{decodeURIComponent(destination)}</p>
        </div>
    );
}