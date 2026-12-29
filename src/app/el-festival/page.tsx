import { DetailsPage, Festival } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Festival de literatura Lenguaraz, Murcia</title>
			<meta
				name="description"
				content="Un espacio para celebrar la riqueza de las lenguas y la literatura de más allá de nuestras fronteras."
			/>
			<DetailsPage pathname="/el-festival" title="¿Qué es Lenguaraz?" label="Festival de literatura - Murcia" variant="narrow">
				<Festival />
			</DetailsPage>
		</>
	);
};

export default Page;
