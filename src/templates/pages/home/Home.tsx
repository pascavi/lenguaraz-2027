import { Header, Highlights } from "@/templates";
import styles from "./Home.module.css";

export const Home = () => {
	return (
		<main className={styles.main}>
			<Header />
			<Highlights />
		</main>
	);
};
