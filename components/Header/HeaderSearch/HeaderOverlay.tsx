import { useWindowScroll } from "@uidotdev/usehooks";
import { createPortal } from "react-dom";
import { TabId } from "./HeaderSearchContainer";
import { usePathname } from "next/navigation";

export const HeaderOverlay = ({ activeTabId }: { activeTabId: TabId }) => {
	const pathname = usePathname();
	const [{ y: windowScrollY }] = useWindowScroll();
	const scrollY = windowScrollY ?? 0;
	const isListingPage = pathname.startsWith("/rooms");
	const shouldShowOverlay = scrollY > 0 || isListingPage;

	if (!activeTabId || !shouldShowOverlay) return null;

	return createPortal(
		<div className="fixed inset-0 bg-black/20 z-20" />,
		document.body,
	);
};
