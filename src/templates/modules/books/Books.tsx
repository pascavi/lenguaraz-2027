import { Flex, Grid, Heading, Text } from "@/components";
import { BOOKS_2025 } from "@/content/books-2025";
import styles from "./Books.module.css";

export const Books = () => {
	return (
		<Flex direction="column" gap="48" className={styles.books}>
			<Text as="p" size="regular">
				Hemos hecho una lista con todos los libros que se presentarán o de los que se hablará en el festival. Puedes conseguirlos en nuestra
				librería de confianza, Educania , cerca del teatro Romea.
			</Text>
			<Grid cols={{ sm: 1, lg: 2 }} gap={{ sm: 24, md: 80 }} rowsGap={{ sm: 24, md: 48 }}>
				{BOOKS_2025.map(book => (
					<Flex as="article" direction="column" className={styles.card} key={book.title} gap="24">
						<Flex gap={{ sm: 16, md: 20 }} align="center">
							<div className={styles.cover}>
								<img src={book.image} alt="" width={461} height={640} loading="lazy" />
							</div>
							<Flex className={styles.details} direction="column" gap="24">
								<div>
									<Heading as="h2" size="small" font="secondary">
										{book.title}
									</Heading>
									<Text as="p" size="small">
										<b>{book.authorLabel}:</b> {book.authors.join(", ")}
									</Text>
									<Text as="p" size="small">
										<b>Editorial:</b> {book.publisher}
									</Text>
								</div>
							</Flex>
						</Flex>
						<Text as="p" size="small" className={styles.description}>
							{book.description}
						</Text>
					</Flex>
				))}
			</Grid>
		</Flex>
	);
};
