import { Flex, Grid } from "@/components";
import styles from "./Footer.module.css";

const footerLinks = [
	{ label: "Contacto", href: "/el-proyecto" },
	{ label: "Agradecimientos", href: "/el-proyecto#agradecimientos" },
	{ label: "Sobre esta web", href: "/la-web" },
	{ label: "Facebook", href: "https://www.facebook.com/lenguarazfest", external: true },
	{ label: "Instagram", href: "https://www.instagram.com/festivallenguaraz", external: true },
	{ label: "Bluesky", href: "https://bsky.app/profile/lenguarazfest.bsky.social", external: true }
];

export const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<Flex direction={{ sm: "column", md: "row" }} className={styles.inner} justify="between" align="start" gap={{ sm: 56, md: 80 }}>
					<nav className={styles["info-nav"]} aria-labelledby="footer-more-info">
						<p id="footer-more-info" className={styles.label}>
							Más información:
						</p>
						<Grid as="ul" className={styles.links} cols={{ sm: 2, md: 1, lg: 2 }} gap="32" rowsGap="8">
							{footerLinks.map(link => (
								<li key={link.label}>
									<a
										href={link.href}
										target={link.external ? "_blank" : undefined}
										rel={link.external ? "noopener noreferrer" : undefined}
									>
										{link.label}
									</a>
								</li>
							))}
						</Grid>
					</nav>

					<Flex direction="column" gap="32" className={styles.support} cols={{ sm: 12, md: 7, xl: 5 }}>
						<Flex align="center" flexWrap className={styles.logos} gap={{ sm: 16, lg: 32 }}>
							<img
								src="/images/logos/mubam.png"
								alt="Museo de Bellas Artes de Murcia"
								title="Museo de Bellas Artes de Murcia"
								width={123}
								height={48}
								loading="lazy"
							/>
							<img
								src="/images/logos/umu.png"
								alt="Universidad de Murcia"
								title="Universidad de Murcia"
								width={195}
								height={48}
								loading="lazy"
							/>
							<img
								className={styles["caja-rural"]}
								src="/images/logos/caja-rural.png"
								alt="Caja Rural"
								title="Caja Rural"
								width={61}
								height={48}
								loading="lazy"
							/>
						</Flex>
						<Flex direction={{ sm: "column", lg: "row" }} gap="16">
							<Flex className={styles["culture-logos"]} gap="8">
								<img
									src="/images/logos/ministerio.jpg"
									alt="Ministerio de Cultura, Gobierno de España"
									title="Ministerio de Cultura, Gobierno de España"
									width={195}
									height={56}
									loading="lazy"
								/>
								<img
									src="/images/logos/lectura_infinita.png"
									alt="Pacto de Estado por la lectura"
									title="Pacto de Estado por la lectura"
									width={157}
									height={150}
									loading="lazy"
								/>
							</Flex>
							<Flex className={styles.grant}>
								Este proyecto ha recibido una ayuda del Ministerio de Cultura a través de la Dirección General del Libro, del Cómic y
								de la Lectura.
							</Flex>
						</Flex>
					</Flex>
				</Flex>
			</div>
		</footer>
	);
};
