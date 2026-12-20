import { Header, Highlights, Authors, Program, Footer } from "@/templates";
import styles from "./Home.module.css";

export const Home = () => {
	return (
		<main className={styles.main}>
			<Header variant="home" />
			<Highlights />
			<Authors />
			<Program />
			<Footer />
		</main>
	);
};
