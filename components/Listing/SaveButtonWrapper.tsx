import { getSession } from "@/lib/session";
import { SaveButton } from "./SaveButton"
import { getOwnWishlists } from "@/api/wishlists";

interface SaveButtonWrapperProps {
    listingId: string;
    location: string;
    iconOnly?: boolean;
}

export const SaveButtonWrapper = async ({ listingId, location, iconOnly }: SaveButtonWrapperProps) => {
    const session = await getSession();
    const wishlists = session?.access_token ? await getOwnWishlists(session?.access_token || "") : [];

    return <SaveButton
        listingId={listingId}
        wishlists={wishlists}
        location={location}
        iconOnly={iconOnly}
    />
}