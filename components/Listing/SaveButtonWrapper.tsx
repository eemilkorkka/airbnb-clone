import { getSession } from "@/lib/session";
import { SaveButton } from "./SaveButton"
import { getOwnWishlists } from "@/api/wishlists";
import { cache } from "react";

interface SaveButtonWrapperProps {
    listingId: string;
    location?: string;
    iconOnly?: boolean;
    iconClassName?: string;
}

const savedListingIdsSet = cache(async (accessToken: string) => {
    console.log("getSavedListingIds ran");
    const wishlists = await getOwnWishlists(accessToken);
    const set = new Set<string>();
    wishlists?.forEach(w => w.listings.forEach(l => set.add(l.id)));
    return set;
});

export const SaveButtonWrapper = async ({ listingId, location, iconOnly, iconClassName }: SaveButtonWrapperProps) => {
    const session = await getSession();
    const wishlists = session?.access_token ? await getOwnWishlists(session.access_token) : [];
    const savedListingIds = session?.access_token ? await savedListingIdsSet(session.access_token) : new Set<string>();

    return <SaveButton
        listingId={listingId}
        savedListingIds={savedListingIds}
        wishlists={wishlists}
        location={location}
        iconOnly={iconOnly}
        iconClassName={iconClassName}
    />
}