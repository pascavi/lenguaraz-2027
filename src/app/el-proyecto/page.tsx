import { DetailsPage, Project } from "@/templates";

const Page = () => {
	return (
		<>
			<title>Sobre el proyecto Lenguaraz</title>
			<meta name="description" content="Sobre el proyecto del festival." />
			<DetailsPage pathname="/el-proyecto" title="El proyecto" label="Festival de literatura - Murcia" variant="narrow">
				<Project />
			</DetailsPage>
		</>
	);
};

export default Page;
