import { DetailsPage, Website } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Sobre la web del Lenguaraz</title>
			<meta name="description" content="Sobre la web del Lenguaraz." />
			<DetailsPage pathname="/la-web" title="La web del Lenguaraz" label="Festival de literatura - Murcia" variant="narrow">
				<Website />
			</DetailsPage>
		</>
	);
};

export default Page;
