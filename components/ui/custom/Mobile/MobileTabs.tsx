import { TabProps } from "./Tab";

interface MobileTabsProps {
	children: Array<React.ReactElement<TabProps>>;
}

export const MobileTabs = ({ children }: MobileTabsProps) => {
	return (
		<nav className="fixed bottom-0 w-full sm:hidden p-3 border boder-t bg-background">
			<div className="flex justify-between max-w-md mx-auto">
				{children}
			</div>
		</nav>
	);
};
