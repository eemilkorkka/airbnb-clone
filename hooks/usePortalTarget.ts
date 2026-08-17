import { useSyncExternalStore } from "react";

export const usePortalTarget = (elementId: string) =>
	useSyncExternalStore(
		() => () => {},
		() => document.getElementById(elementId),
		() => null,
	);
