import { Content } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Los libros | Festival de literatura Lenguaraz</title>
			<meta name="description" content="Los libros y autores invitados del Festival de literatura Lenguaraz." />
			<Content title="Los libros" label="Segunda edición - Febrero 2027">
				<h2>Ediciones para leer y compartir</h2>
				<p>
					La selección de libros y autores se publicará próximamente como parte del programa de esta edición.
				</p>
			</Content>
		</>
	);
};

export default Page;
