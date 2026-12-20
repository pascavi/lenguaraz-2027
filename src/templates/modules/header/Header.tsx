import { Flex, Logo, IconAsButton, Heading, Text } from "@/components";
import styles from "./Header.module.css";

type Props = {
	variant?: "default" | "home";
	label?: React.ReactNode;
	title?: React.ReactNode;
};

export const Header = ({ variant = "default", label, title }: Props) => {
	const isSmall = variant !== "home";

	return (
		<header className={[styles.header, isSmall && styles.small].filter(Boolean).join(" ")}>
			<div className={styles.container}>
				<Flex direction="column" align="center" className={styles.inner} gap={{ sm: 40, lg: 0 }}>
					<Flex justify="center" className={styles["top-container"]}>
						<Flex justify="between" align="center" className={styles.top}>
							<Flex align="center" gap={{ sm: 48, lg: 80 }} flexGrow="1">
								<div className={styles.logo}>
									<a href="/">
										<Logo />
									</a>
								</div>
								<nav className={styles["utility-nav"]} aria-label="Menu">
									<Flex as="ul" align="center" gap={{ sm: 16, lg: 24 }}>
										<li>
											<a href="/el-festival">El festival</a>
										</li>
										<li>
											<a href="/el-programa">El programa</a>
										</li>
										<li>
											<a href="/los-libros">Los libros</a>
										</li>
									</Flex>
								</nav>
							</Flex>
							<Flex align="center" gap={{ sm: 20, lg: 24 }} aria-label="En redes sociales" flexGrow="0" className={styles.social}>
								<IconAsButton codename="facebook" size="24" aria-label="Facebook" />
								<IconAsButton codename="instagram" size="24" aria-label="Instagram" />
								<IconAsButton codename="share" size="24" aria-label="Compartir" />
							</Flex>
							<IconAsButton codename="burger" size="24" aria-label="Menú" className={styles.burger} />
						</Flex>
					</Flex>
					<Flex
						justify="between"
						align={isSmall ? "start" : "center"}
						className={styles.bottom}
						direction={isSmall ? "column" : { sm: "column", md: "row" }}
						gap={isSmall ? 32 : { sm: 48, md: 40 }}
					>
						<Flex direction="column" gap="16">
							<Text transform="uppercase">{label ?? "Festival de literatura - Murcia"}</Text>
							<Heading size={isSmall ? "page-title" : "hero-title"} font="secondary">
								{title ?? (
									<>
										Donde las lenguas son
										<br /> casas abiertas
									</>
								)}
							</Heading>
						</Flex>
						{!isSmall && (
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
