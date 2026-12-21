import { DetailsPage } from "@/templates";
import { RichText } from "@/components";

const Page = () => {
	return (
		<>
			<title>Los libros | Festival de literatura Lenguaraz</title>
			<meta name="description" content="Los libros y autores invitados del Festival de literatura Lenguaraz." />
			<DetailsPage pathname="/los-libros" title="Los libros" label="Segunda edición - Febrero 2027" variant="narrow">
				<RichText>
					<h2>Ediciones para leer y compartir</h2>
					<p>La selección de libros y autores se publicará próximamente como parte del programa de esta edición.</p>
				</RichText>
			</DetailsPage>
		</>
	);
};

export default Page;
