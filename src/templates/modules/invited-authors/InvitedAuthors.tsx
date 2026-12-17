import { Heading, Text, Flex } from "@/components";
import styles from "./InvitedAuthors.module.css";

const invitedAuthors = [
	{ name: "Azahara Palomeque", title: "Escritora y poeta", image: "/images/azahara-palomeque.jpg" },
	{ name: "Carmen Pujante", title: "Profesora de teoría de la literatura", image: "/images/carmen-pujante.jpg" },
	{ name: "Juan Arnau", title: "Filósofo y ensayista", image: "/images/juan-arnau.jpg" },
	{ name: "Maram El Musri", title: "Poeta y escritora", image: "/images/maram-el-musri.jpg" },
	{ name: "Mariola Urrea", title: "Catedrática de Derecho", image: "/images/mariola-urrea.jpg" },
	{ name: "Marta Carnicero", title: "Escritora y divulgadora gastronómica", image: "/images/marta-carnicero.jpg" },
	{ name: "Miguel Ángel Hernández", title: "Escritor e historiador del arte", image: "/images/miguel-angel-hernandez.jpg" },
	{ name: "Sami Naïr", title: "Politólogo y filósofo", image: "/images/sami-nair.jpg" }
];

export const InvitedAuthors = () => {
	return (
		<section className={styles["invited-authors"]} aria-label="Autores invitados">
			<Flex className={styles.inner} gap={{ sm: 32, md: 48 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex cols={{ sm: 12, md: 2 }}>
					<Heading as="h3" size="xlarge" font="secondary">
						Voces invitadas
					</Heading>
				</Flex>
				<Flex cols={{ sm: 12, md: 10 }}>
					<ul className={styles["authors-grid"]} aria-label="Autores invitados">
						{invitedAuthors.map((author, index) => (
							<li className={styles["author-card"]} key={`${author.name}-${index}`}>
								<div className={styles["author-image"]}>
									<img
										src={author.image}
										alt={`Retrato de ${author.name}`}
										width={400}
										height={400}
										loading="lazy"
									/>
								</div>
								<Text as="p" size="regular" bold>
									{author.name}
								</Text>
								<Text as="p" size="small" className={styles["author-title"]}>
									{author.title}
								</Text>
							</li>
						))}
					</ul>
				</Flex>
			</Flex>
		</section>
	);
};
