import { Flex } from "@/components";
import styles from "./DesktopNav.module.css";

type Props = {
	links: { label: string; href: string }[];
	pathname?: string;
};

export function DesktopNav({ links, pathname }: Props) {
	const getCurrent = (href: string) => {
		if (pathname === href) return "page";
		// Subpages still belong to their section
		return pathname?.startsWith(`${href}/`) ? "true" : undefined;
	};

	return (
		<nav className={styles["desktop-nav"]} aria-label="Menu">
			<Flex as="ul" gap={{ sm: 16, lg: 24 }}>
				{links.map(link => (
					<li key={link.href}>
						<a href={link.href} aria-current={getCurrent(link.href)}>
							{link.label}
						</a>
					</li>
				))}
			</Flex>
		</nav>
	);
}
