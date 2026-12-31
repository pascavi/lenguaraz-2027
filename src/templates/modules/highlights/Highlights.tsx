import { Heading, Text, Flex, Icon, CtaLink } from "@/components";
import styles from "./Highlights.module.css";

export const Highlights = () => {
	return (
		<section className={styles.highlights} aria-label="Destacados">
			<Flex gap={{ sm: 48, xl: 80 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex gap={{ sm: 56, xl: 48 }} cols={{ sm: 8, lg: 9 }} direction={{ sm: "column", lg: "row" }}>
					<Flex as="article" direction="column" justify="between" gap="16">
						<Flex direction="column" gap={{ sm: 12, md: 24, xl: 36 }}>
							<Heading as="h3" size="large">
								El festival
							</Heading>
							<Flex direction="column" gap="8">
								<Text as="p" size="regular">
									<b>Lenguaraz</b> es un festival para celebrar la riqueza de las lenguas. Es un festival para disfrutar de la
									literatura escrita más allá de nuestras fronteras, es un espacio para degustar jugosas conversaciones literarias,
									dulces recitales y sabrosos debates.
								</Text>
							</Flex>
						</Flex>
						<CtaLink text="Leer más" href="/el-festival" />
					</Flex>
					<Flex as="article" direction="column" justify="between" gap="16">
						<Flex direction="column" gap={{ sm: 12, md: 24, l: 36 }}>
							<Heading as="h3" size="large">
								2ª Edición, le français
							</Heading>
							<Flex direction="column" gap="8">
								<Text as="p" size="regular">
									Lenguaraz 2027 se celebrará del <b>29 de enero al 7 de febrero</b> en el Museo de Bellas Artes de Murcia (MUBAM).
								</Text>
								<Text as="p" size="regular">
									Cada edición de Lenguaraz tiene una lengua como protagonista, esta segunda edición estará dedicada al{" "}
									<b>francés</b>.
								</Text>
							</Flex>
							<CtaLink text="Ver programa" href="/el-programa" />
						</Flex>
					</Flex>
				</Flex>
				<Flex cols={{ sm: 5, lg: 3 }} justify={{ sm: "start", md: "end" }}>
					<Flex as="article" gap={{ sm: 16, md: 24 }} className={styles["green-card"]} direction="column">
						<Flex align="center" gap="8" flexWrap>
							<Icon codename="calendar" size="24" />
							<Text as="p" size="small">
								Apunta la fecha
							</Text>
						</Flex>

						<Heading as="p" size="large" font="secondary">
							29 de Enero al
							<br />7 de Febrero
						</Heading>
						<Text as="p" size="small">
							Museo de Bellas Artes de Murcia (MUBAM)
						</Text>
						<a
							className={styles["hollow-button"]}
							href="https://maps.app.goo.gl/8LrxGvuHh6B2SwiL7"
							target="_blank"
							rel="noopener noreferrer"
						>
							Cómo llegar
						</a>
					</Flex>
				</Flex>
			</Flex>
		</section>
	);
};
