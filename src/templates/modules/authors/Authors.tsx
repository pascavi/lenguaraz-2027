import { Heading, Text, Flex, Grid } from "@/components";
import styles from "./Authors.module.css";

const authors = [
	{ name: "Azahara Palomeque", title: "Escritora y poeta", image: "/images/azahara-palomeque.jpg" },
	{ name: "Carmen Pujante", title: "Profesora de teoría de la literatura", image: "/images/carmen-pujante.jpg" },
	{ name: "Juan Arnau", title: "Filósofo y ensayista", image: "/images/juan-arnau.jpg" },
	{ name: "Maram El Musri", title: "Poeta y escritora", image: "/images/maram-el-musri.jpg" },
	{ name: "Mariola Urrea", title: "Catedrática de Derecho", image: "/images/mariola-urrea.jpg" },
	{ name: "Marta Carnicero", title: "Escritora y divulgadora", image: "/images/marta-carnicero.jpg" },
	{ name: "Miguel Ángel Hernández", title: "Escritor e historiador del arte", image: "/images/miguel-angel-hernandez.jpg" },
	{ name: "Pedro Baños", title: "Doctor en sociología", image: "/images/pedro-banos.jpg" },
	{ name: "Sami Naïr", title: "Politólogo y filósofo", image: "/images/sami-nair.jpg" }
];

export const Authors = () => {
	return (
		<section className={styles.authors} aria-label="Autores invitados">
			<Flex className={styles.inner} gap={{ sm: 32, lg: 56 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex cols={{ sm: 12, md: 2 }} direction="column" gap={{ sm: 20, md: 32 }} justify="start">
					<Heading as="h3" size="xlarge" font="secondary" className={styles["heading"]}>
						Voces invitadas
					</Heading>
					<Text as="p" size="small" className={styles["heading-description"]}>
						Conoce a quienes forman parte de las voces invitadas de esta edición.
					</Text>
				</Flex>
				<Flex cols={{ sm: 12, md: 10 }}>
					<Grid
						as="ul"
						className={styles["authors-grid"]}
						cols={{ sm: 2, md: 3, lg: 4, xl: 5 }}
						gap={{ sm: 24, md: 20, lg: 32 }}
						rowsGap={{ sm: 32, md: 32, lg: 32 }}
						aria-label="Autores invitados"
					>
						{authors.map((author, index) => (
							<Flex as="li" direction="column" gap="16" className={styles["author-card"]} key={`${author.name}-${index}`}>
								<div className={styles["author-image"]}>
									<img src={author.image} alt={`Retrato de ${author.name}`} width={400} height={400} loading="lazy" />
								</div>
								<Flex direction="column" gap="4">
									<Text as="p" size="regular" bold>
										{author.name}
									</Text>
									<Text as="p" size="small" className={styles["author-title"]}>
										{author.title}
									</Text>
								</Flex>
							</Flex>
						))}
					</Grid>
				</Flex>
			</Flex>
		</section>
	);
};
