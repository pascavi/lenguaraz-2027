import { Flex, Logo, IconAsButton, Heading, Text } from "@/components";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import styles from "./Header.module.css";

const navLinks = [
	{ label: "El festival", href: "/el-festival" },
	{ label: "El programa", href: "/el-programa" },
	{ label: "Los libros", href: "/los-libros" }
];

type Props = {
	variant?: "default" | "home";
	label?: React.ReactNode;
	title?: React.ReactNode;
	pathname?: string;
};

export const Header = ({ variant = "default", label, title, pathname }: Props) => {
	const isHome = variant === "home";

	return (
		<header className={[styles.header, styles[variant]].filter(Boolean).join(" ")}>
			<div className={styles.container}>
				<Flex direction="column" align="center" className={styles.inner}>
					<Flex justify="center" className={styles["top-container"]}>
						<Flex justify="between" align={{ sm: "start", lg: "center" }} className={styles.top}>
							<Flex align="center" gap={{ sm: 48, lg: 80 }} flexGrow="1">
								<div className={styles.logo}>
									<a href="/">
										<Logo />
									</a>
								</div>
								<DesktopNav links={navLinks} pathname={pathname} />
							</Flex>
							<Flex align="center" gap={{ sm: 20, lg: 24 }} aria-label="En redes sociales" flexGrow="0" className={styles.social}>
								<IconAsButton codename="facebook" size="24" aria-label="Facebook" />
								<IconAsButton codename="instagram" size="24" aria-label="Instagram" />
								<IconAsButton codename="share" size="24" aria-label="Compartir" />
							</Flex>
							<MobileNav links={navLinks} burgerClassName={styles.burger} />
						</Flex>
					</Flex>
					<Flex justify="between" align="center" className={styles.bottom} direction={isHome ? { sm: "column", md: "row" } : "row"}>
						<Flex direction="column" gap="16" className={styles.heading}>
							<Text transform="uppercase">{label ?? "Festival de literatura - Murcia"}</Text>
							<Heading size={isHome ? "hero-title" : "page-title"} font="secondary">
								{title ?? (
									<>
										Donde las lenguas son
										<br /> casas abiertas
									</>
								)}
							</Heading>
						</Flex>
						{isHome && (
							<div className={styles.birds}>
								<img src="/svg/birds.svg" alt="Birds" />
							</div>
						)}
					</Flex>
				</Flex>
			</div>
		</header>
	);
};
