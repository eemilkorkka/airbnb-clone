"use client";

import { useEffect, useState } from "react";

type UseObjectUrl = (object: Blob | MediaSource | null) => string | undefined;

export const useObjectUrl: UseObjectUrl = (
	object: Blob | MediaSource | null,
): string | undefined => {
	const [url, setUrl] = useState<string | undefined>();

	useEffect(() => {
		if (!object) {
			return;
		}

		const newUrl = URL.createObjectURL(object);
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setUrl(newUrl);

		return () => {
			URL.revokeObjectURL(newUrl);
			setUrl(undefined);
		};
	}, [object]);

	return url;
};
