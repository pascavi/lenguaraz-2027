import { Flex, Grid, Heading, Text } from "@/components";
import { PROGRAM_2027 } from "@/content/program-2027";
import styles from "./Summary.module.css";

export const Summary = () => {
	return (
		<section id="summary" className={styles.summary} aria-label="Summary">
			<Flex gap={{ sm: 32, md: 48 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex cols={{ sm: 12, md: 2 }} direction="column" gap={{ sm: 20, md: 32 }} justify="start">
					<Heading as="h3" size="xlarge" font="secondary" className={styles.heading}>
						Programa
					</Heading>
					<Text as="p" size="small" className={styles["heading-description"]}>
						Consulta las actividades, encuentros y sesiones previstas.
					</Text>
				</Flex>
				<Flex cols={{ sm: 12, md: 10 }}>
					<Grid className={styles.days} cols={{ sm: 1, lg: 2 }} gap={{ sm: 16, lg: 24 }} aria-label="Programa por días">
						{PROGRAM_2027.map(day => (
							<article className={styles.day} key={`${day.day}-${day.date}`}>
								<header className={styles.dayHeader}>
									<div className={styles.date}>
										<Text as="span" size="small" font="secondary" transform="uppercase" bold>
											{day.day}
										</Text>
										<Heading as="p" size="medium" font="secondary">
											{day.date}
										</Heading>
									</div>
									<Text as="span" size="tiny" transform="uppercase" bold className={styles.phase}>
										{day.phase}
									</Text>
								</header>

								<div className={styles.sessions}>
									{day.sessions.map((session, sessionIndex) => (
										<div className={styles.session} key={`${session.title}-${sessionIndex}`}>
											<Text as="p" size="small" bold transform="uppercase" className={styles.time}>
												{session.slot} - {session.time}
											</Text>
											<Heading as="h4" size="small" font="secondary" className={styles.sessionTitle}>
												{session.title}
											</Heading>
											<Text as="p" size="regular" className={styles.speakers}>
												{session.speakers.map(speaker => speaker.name).join(", ")}
											</Text>
										</div>
									))}
								</div>
							</article>
						))}
					</Grid>
				</Flex>
			</Flex>
		</section>
	);
};
