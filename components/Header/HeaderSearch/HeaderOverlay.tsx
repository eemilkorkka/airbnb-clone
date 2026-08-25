import { useWindowScroll } from "@uidotdev/usehooks";
import { createPortal } from "react-dom";
import { TabId } from "./HeaderSearchContainer";
import { usePathname } from "next/navigation";
import { useIsMounted } from "@/hooks/useIsMounted";

export const HeaderOverlay = ({ activeTabId }: { activeTabId: TabId }) => {
	const pathname = usePathname();
	const isMounted = useIsMounted();
	const [{ y: windowScrollY }] = useWindowScroll();
	const scrollY = windowScrollY ?? 0;
	const isListingPage = pathname.startsWith("/rooms");
	const shouldShowOverlay = scrollY > 0 || isListingPage;

	if (!isMounted || !activeTabId || !shouldShowOverlay) return null;

	return createPortal(
		<div className="fixed inset-0 bg-black/20 z-20" />,
		document.body,
	);
};
