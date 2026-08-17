"use client";

import { useSyncExternalStore } from "react";

export const usePortalTarget = (elementId: string) => {
	return useSyncExternalStore(
		() => () => {},
		() => document.getElementById(elementId),
		() => null,
	);
};
