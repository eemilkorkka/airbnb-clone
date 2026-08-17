import { useSyncExternalStore } from "react";

export const useIsMounted = () =>
	useSyncExternalStore(
		() => () => {},
		() => true,
		() => false,
	);
