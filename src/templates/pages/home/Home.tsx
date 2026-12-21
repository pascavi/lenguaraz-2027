import { Header, Highlights, Authors, Program, Footer } from "@/templates";
import styles from "./Home.module.css";

export const Home = () => {
	return (
		<main className={styles.main}>
			<Header variant="home" />
			<div className={styles.container}>
				<Highlights />
				<Authors />
				<Program />
			</div>
			<Footer />
		</main>
	);
};
