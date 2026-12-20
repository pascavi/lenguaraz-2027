import { Footer, Header, Program } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Programa | Festival de literatura Lenguaraz</title>
			<meta name="description" content="Programa de actividades y encuentros del Festival de literatura Lenguaraz." />
			<Header title="El programa" label="Segunda edición - Febrero 2027" />
			<Program />
			<Footer />
		</>
	);
};

export default Page;
