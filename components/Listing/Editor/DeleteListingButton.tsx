"use client";

import { deleteListing } from "@/app/actions/listing/deleteListing";
import { Button } from "@/components/ui/button";
import { toastError } from "@/lib/toast";
import { Trash } from "lucide-react";
import { useActionState, useEffect } from "react";

export const DeleteListingButton = ({ listingId }: { listingId: string }) => {
	const deleteListingAction = deleteListing.bind(null, listingId);
	const [state, action] = useActionState(deleteListingAction, {
		success: false,
	});

	useEffect(() => {
		if (state?.error) {
			toastError(state.error);
		}
	}, [state]);

	return (
		<form>
			<Button
				type="submit"
				formAction={action}
				variant="ghost"
				size="icon-lg"
				className="size-10 rounded-full"
			>
				<Trash />
			</Button>
		</form>
	);
};
