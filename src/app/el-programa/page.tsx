import { DetailsPage, Program } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Programa | Festival de literatura Lenguaraz</title>
			<meta name="description" content="Programa de actividades y encuentros del Festival de literatura Lenguaraz." />
			<DetailsPage pathname="/el-programa" title="El programa" label="Segunda edición - El francés">
				<Program />
			</DetailsPage>
		</>
	);
};

export default Page;
