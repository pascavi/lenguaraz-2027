import { Flex, Logo, IconAsButton, Heading, Text } from "@/components";
import styles from "./Header.module.css";

export const Header = () => {
	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<Flex direction="column" className={styles.inner} gap="72">
					<Flex justify="between" align="center" className={styles.top}>
						<Flex align="center" gap="80" flexGrow="1">
							<div className={styles.logo}>
								<Logo />
							</div>
							<nav className={styles.utilityNav} aria-label="Utility navigation">
								<Flex as="ul" align="center" gap="16" className={styles.utilityList}>
									<li>
										<a href="#">El festival</a>
									</li>
									<li>
										<a href="#">El programa</a>
									</li>
									<li>
										<a href="#">Los libros</a>
									</li>
								</Flex>
							</nav>
						</Flex>
						<Flex align="center" gap="24" aria-label="Social links" flexGrow="0">
							<IconAsButton codename="facebook" size="24" aria-label="Facebook" />
							<IconAsButton codename="instagram" size="24" aria-label="Instagram" />
							<IconAsButton codename="share" size="24" aria-label="Share" />
						</Flex>
					</Flex>
					<Flex justify="between" align="center" className={styles.bottom}>
						<Flex direction="column" gap="8">
							<Text transform="uppercase">Festival de literatura - Murcia</Text>
							<Heading size="hero-title">
								Donde las lenguas son
								<br /> casas abiertas
							</Heading>
						</Flex>
						<div className={styles.birds}>
							<img src="/svg/birds.svg" alt="Birds" width="280" />
						</div>
					</Flex>
				</Flex>
			</div>
		</header>
	);
};
