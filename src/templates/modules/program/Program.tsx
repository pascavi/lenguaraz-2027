import { Flex, Grid, Heading, Text } from "@/components";
import styles from "./Program.module.css";

const program = [
	{
		day: "Jueves",
		date: "4 Feb",
		phase: "Prólogo",
		sessions: [
			{
				title: "Reestructuración territorial y desigualdad social",
				time: "Tarde - 18h",
				participants: ["Pedro Baños", "Carmen Pujante"].join(", ")
			}
		]
	},
	{
		day: "Viernes",
		date: "5 Feb",
		phase: "Nudo",
		sessions: [
			{
				title: "Filosofía para mirar de cerca",
				time: "Tarde - 18h",
				participants: ["Juan Arnau", "Jorge Ollero"].join(", ")
			}
		]
	},
	{
		day: "Sábado",
		date: "6 Feb",
		phase: "Nudo",
		sessions: [
			{
				title: "Poéticas del cuerpo y la memoria",
				time: "Mañana - 12h",
				participants: ["Maram el Musri", "M. Ángeles Carnacea"].join(", ")
			},
			{
				title: "Escrituras para habitar el presente",
				time: "Tarde - 18h",
				participants: ["Azahara Palomeque", "Miguel Ángel Hernández", "Marta Carnicero"].join(", ")
			}
		]
	},
	{
		day: "Domingo",
		date: "7 Feb",
		phase: "Desenlace",
		sessions: [
			{
				title: "Democracia, memoria y futuro",
				time: "Tarde - 18h",
				participants: ["Sami Naïr", "Mariola Urrea"].join(", ")
			}
		]
	}
];

export const Program = () => {
	return (
		<section id="program" className={styles.program} aria-label="Program">
			<Flex className={styles.inner} gap={{ sm: 32, md: 48 }} direction={{ sm: "column", md: "row" }} align="start">
				<Flex cols={{ sm: 12, md: 2 }} direction="column" gap="32" justify="start">
					<Heading as="h3" size="xlarge" font="secondary" className={styles.heading}>
						Programa
					</Heading>
					<Text as="p" size="small" className={styles["heading-description"]}>
						Consulta las actividades, encuentros y sesiones previstas.
					</Text>
				</Flex>
				<Flex cols={{ sm: 12, md: 10 }}>
					<Grid
						className={styles.days}
						cols={{ sm: 1, lg: 2 }}
						gap={{ sm: 16, lg: 24 }}
						aria-label="Programa por días"
					>
						{program.map(day => (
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
												{session.time}
											</Text>
											<Heading as="h4" size="small" font="secondary" className={styles.sessionTitle}>
												{session.title}
											</Heading>
											<Text as="p" size="regular" className={styles.participants}>
												{session.participants}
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
