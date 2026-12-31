import { Heading, Text, Flex, Grid } from "@/components";
import { AUTHORS_2027 } from "@/content/authors-2027";
import styles from "./Authors.module.css";

export const Authors = () => {
	return (
		<section className={styles.authors} aria-label="Autores invitados">
			<Flex gap={{ sm: 32, lg: 56 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex cols={{ sm: 12, md: 3, lg: 2 }} direction="column" gap={{ sm: 20, md: 32 }} justify="start">
					<Heading as="h3" size="xlarge" font="secondary" className={styles["heading"]}>
						Voces invitadas
					</Heading>
					<Text as="p" size="small" className={styles["heading-description"]}>
						Conoce a quienes forman parte de las voces invitadas de esta edición.
					</Text>
				</Flex>
				<Flex cols={{ sm: 12, md: 9, lg: 10 }}>
					<Grid
						as="ul"
						className={styles["authors-grid"]}
						cols={{ sm: 2, md: 3, lg: 5, xl: 6 }}
						gap={{ sm: 24, md: 20, lg: 16 }}
						rowsGap={{ sm: 32, md: 32, lg: 24 }}
						aria-label="Autores invitados"
					>
						{AUTHORS_2027.map((author, index) => (
							<Flex as="li" direction="column" gap="16" className={styles["author-card"]} key={`${author.name}-${index}`}>
								<div className={styles["author-image"]}>
									<img
										src={`/images/authors/${author.image}`}
										alt={`Retrato de ${author.name}`}
										width={400}
										height={400}
										loading="lazy"
									/>
								</div>
								<Flex direction="column" gap="8">
									<Text as="p" size="small" bold className={styles["author-name"]}>
										{author.name}
									</Text>
									<Text as="p" size="xsmall" className={styles["author-title"]}>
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
