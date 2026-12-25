"use client";

import React from "react";
import { Flex, Icon, IconAsButton } from "@/components";
import styles from "./MobileNav.module.css";

const SCROLL_THRESHOLD = 100;

const subscribeToScroll = (onChange: () => void) => {
	window.addEventListener("scroll", onChange, { passive: true });
	return () => window.removeEventListener("scroll", onChange);
};

const isPastThreshold = () => window.scrollY > SCROLL_THRESHOLD;

const share = () => {
	// Rejects when the user dismisses the share sheet
	navigator.share?.({ title: document.title, url: window.location.href }).catch(() => {});
};

type Props = {
	links: { label: string; href: string }[];
	burgerClassName?: string;
};

export function MobileNav({ links, burgerClassName }: Props) {
	const id = React.useId();
	const isScrolled = React.useSyncExternalStore(subscribeToScroll, isPastThreshold, () => false);
	const [isRequested, setIsRequested] = React.useState(false);

	// Scrolling takes over from the burger, so returning to the top hides the overlay
	if (isScrolled && isRequested) setIsRequested(false);

	const isOpen = isScrolled || isRequested;

	return (
		<>
			<IconAsButton
				codename="burger"
				size="20"
				aria-label="Menú"
				aria-controls={id}
				aria-expanded={isOpen}
				className={burgerClassName}
				onClick={() => setIsRequested(true)}
			/>
			<div id={id} className={[styles.overlay, isOpen && styles.open].filter(Boolean).join(" ")} inert={!isOpen}>
				<Flex justify="between" align="center" flexWrap>
					<nav aria-label="Menú fijo">
						<Flex as="ul" gap={{ sm: 16, md: 24 }}>
							{links.map(link => (
								<li key={link.href}>
									<a href={link.href}>{link.label}</a>
								</li>
							))}
						</Flex>
					</nav>
					<Flex align="center" gap={{ sm: 12, md: 16 }} className={styles.social}>
						<a href="https://www.instagram.com/festivallenguaraz" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
							<Icon codename="instagram" size="20" aria-hidden="true" />
						</a>
						<a href="https://www.facebook.com/lenguarazfest" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
							<Icon codename="facebook" size="20" aria-hidden="true" />
						</a>
						<IconAsButton codename="share" size="20" aria-label="Compartir" onClick={share} />
					</Flex>
				</Flex>
			</div>
		</>
	);
}
