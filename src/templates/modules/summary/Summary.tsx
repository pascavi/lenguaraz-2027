import { Flex, Grid, Heading, Text } from "@/components";
import { PROGRAM_2027 } from "@/content/program-2027";
import styles from "./Summary.module.css";

const CARDS = PROGRAM_2027.flatMap(data => {
	const bySlot = data.sessions.reduce((slots, session) => {
		const sessions = slots[session.slot]?.sessions || [];
		const newSessions = [...sessions, session];
		slots[session.slot] = { ...data, slot: session.slot, sessions: newSessions };
		return slots;
	}, {});
	return Object.values(bySlot);
});

export const Summary = () => {
	return (
		<section id="summary" className={styles.summary} aria-label="Summary">
			<Flex gap={{ sm: 32, md: 48 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex cols={{ sm: 12, md: 3, lg: 2 }} direction="column" gap={{ sm: 20, md: 32 }} justify="start">
					<Heading as="h3" size="xlarge" font="secondary" className={styles.heading}>
						Programa
					</Heading>
					<Text as="p" size="small" className={styles["heading-description"]}>
						Consulta las actividades, encuentros y sesiones previstas.
					</Text>
				</Flex>
				<Flex cols={{ sm: 12, md: 9, lg: 10 }}>
					<Grid className={styles.days} cols={{ sm: 1, lg: 2 }} gap={{ sm: 16, lg: 24 }} aria-label="Programa por días">
						{CARDS.map(({ slot, sessions, day, date, phase }, slotIndex) => (
							<article className={styles.sessionCard} key={`${day}-${slotIndex}-${slot}`}>
								<header className={styles.sessionHeader}>
									<div className={styles.date}>
										<Text as="span" size="small" font="secondary" transform="uppercase" bold>
											{day}
										</Text>
										<Heading as="p" size="medium" font="secondary">
											{date}
										</Heading>
									</div>
									<Text as="span" size="tiny" transform="uppercase" bold className={styles.phase}>
										{phase}
									</Text>
								</header>

								<div className={styles.sessions}>
									{sessions.map((session, sessionIndex) => (
										<div className={styles.session} key={`${session.title}-${sessionIndex}`}>
											{"note" in session && session.note && (
												<Text as="p" size="small">
													{session.note}
												</Text>
											)}
											<Text as="p" size="small" bold transform="uppercase" className={styles.time}>
												{session.slot} - {session.time}, {session.place}
											</Text>
											<Heading as="h4" size="small" font="secondary" className={styles.sessionTitle}>
												{session.title}
											</Heading>
											<Text as="p" size="small" className={styles.speakers}>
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
