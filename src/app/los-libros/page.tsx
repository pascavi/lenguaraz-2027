import { Books, DetailsPage } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Los libros del festival</title>
			<meta
				name="description"
				content="Listado de los libros que presentaremos o comentaremos durante la primera edición del festival Lenguaraz."
			/>
			<DetailsPage pathname="/los-libros" title="Los libros" label="Segunda edición - Feb. 2027" variant="narrow">
				<Books />
			</DetailsPage>
		</>
	);
};

export default Page;
