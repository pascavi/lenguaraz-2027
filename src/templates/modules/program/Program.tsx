import { Flex, Grid, Heading, RichText, Text } from "@/components";
import { PROGRAM_2027 } from "@/content/program-2027";
import styles from "./Program.module.css";

export const Program = () => {
	return (
		<Flex as="section" id="program" className={styles.program} direction="column" gap={{ sm: 32, lg: 56 }}>
			<RichText>
				<p>
					Del 4 al 7 de febrero de 2027, <b>Lenguaraz</b> propone cuatro jornadas dedicadas a la literatura francesa y a conversaciones
					sobre el territorio, la desigualdad social, la memoria, las poéticas del cuerpo y el futuro de la democracia.
				</p>
			</RichText>
			<Grid cols={{ sm: 1, md: 2 }} gap={{ sm: 32, lg: 48 }} row-gap="24">
				{PROGRAM_2027.flatMap((day, i) =>
					day.sessions.map((session, j) => (
						<Flex as="article" className={styles.session} cols={{ sm: 12, lg: 6 }} direction="column" gap="24" key={`${i}-${j}`}>
							<Flex as="header" direction="column" gap="16">
								<Flex direction="column" gap="4">
									<Text as="p" size="small" bold transform="uppercase" className={styles.time}>
										{day.day} {day.date} · {session.time}
									</Text>
									<Heading as="h2" size="small" font="secondary">
										{session.title}
									</Heading>
									<Text as="p" size="regular" className={styles.speakersList}>
										{session.speakers.map(speaker => speaker.name).join(", ")}
									</Text>
								</Flex>
								<Flex as="ul" className={styles.speakers} gap="12">
									{session.speakers.map((speaker, speakerIndex) => (
										<Flex as="li" className={styles.speaker} direction="column" gap={4} key={`${speaker.name}-${speakerIndex}`}>
											<img src={speaker.picture} alt="" width={400} height={400} loading="lazy" />
										</Flex>
									))}
								</Flex>
							</Flex>

							<Text as="p" size="regular" className={styles["teaser-text"]}>
								{session.teaser}
							</Text>
						</Flex>
					))
				)}
			</Grid>
		</Flex>
	);
};
