import { Flex, Grid, Heading, RichText, Text } from "@/components";
import { PROGRAM_2027 } from "@/content/program-2027";
import styles from "./Program.module.css";

export const Program = () => {
	return (
		<Flex as="section" id="program" className={styles.program} direction="column" gap={{ sm: 32, md: 56 }}>
			<RichText>
				<p>
					Del 29 de enero al 7 de febrero de 2027, <b>Lenguaraz</b> propone cuatro jornadas dedicadas a la literatura francesa y a
					conversaciones sobre el territorio, la desigualdad social, la memoria, las poéticas del cuerpo y el futuro de la democracia.
				</p>
			</RichText>
			<Grid cols={{ sm: 1, lg: 2 }} gap={{ sm: 24, lg: 32, xl: 48 }}>
				{PROGRAM_2027.flatMap((day, i) =>
					day.sessions.map((session, j) => (
						<Flex as="article" className={styles.session} cols={{ sm: 12, lg: 6 }} direction="column" gap="24" key={`${i}-${j}`}>
							<Flex justify="between">
								<Flex direction="column" gap="4">
									<Text as="p" size="small" bold transform="uppercase" className={styles.time}>
										{day.day} {day.date} - {session.time}
									</Text>
									<Text as="p" size="small">
										{session.place}
									</Text>
								</Flex>
								<Text as="span" size="tiny" transform="uppercase" bold className={styles.phase}>
									{day.phase}
								</Text>
							</Flex>
							<Flex as="header" direction={{ sm: "column", md: "row" }} gap={{ sm: "16", md: "32" }}>
								<Flex direction="column" gap="24" flexGrow="1">
									<Flex direction="column" gap="8">
										<Heading as="h2" size="medium" font="secondary">
											{session.title}
										</Heading>
										<Flex direction="column" gap="4">
											<Text as="p" size="regular" className={styles.speakersList}>
												{session.speakers.map(speaker => speaker.name).join(", ")}
											</Text>
											{session.host && (
												<Text as="p" size="xsmall">
													Modera: {session.host}
												</Text>
											)}
										</Flex>
									</Flex>
								</Flex>
								<Flex as="ul" className={styles.speakers} gap="12" flexGrow="0" align="start" justify={{ sm: "start", md: "end" }}>
									{session.speakers.map((speaker, speakerIndex) => (
										<li className={styles.speaker} key={`${speaker.name}-${speakerIndex}`}>
											<img src={`/images/authors/${speaker.picture}`} alt="" width={400} height={400} loading="lazy" />
										</li>
									))}
								</Flex>
							</Flex>

							<Text as="p" size="small" className={styles["teaser-text"]}>
								{session.teaser}
							</Text>
						</Flex>
					))
				)}
			</Grid>
		</Flex>
	);
};
