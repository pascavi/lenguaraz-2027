import { DetailsPage } from "./DetailsPage";
import { RichText } from "@/components";

export default {
	title: "Pages/DetailsPage",
	component: DetailsPage,
	parameters: {
		layout: "fullscreen"
	}
};

const Example = (
	<RichText>
		<h2>El festival</h2>
		<p>
			Es un festival de literatura en el que también trataremos temáticas como la lingüística, la traducción e interpretación, la etnología del
			lenguaje, las ciencias de la comunicación, la política, el pensamiento y el arte.
		</p>
		<p>
			Creemos firmemente que las lenguas han de ser puentes y no muros. Entendemos que las lenguas que existen en el mundo ensanchan nuestra
			realidad y enriquecen nuestro pensamiento. Estamos convencidas de que, como dice el verso de{" "}
			<a href="https://www.lacasaconlibros.com/" target="_blank" rel="noreferrer">
				Luis Melgarejo
			</a>
			, «las lenguas son casas abiertas» y, por ello, <b>Lenguaraz</b> será un espacio de promoción de la lectura centrado en todo lo que tenga
			que ver con las lenguas y las distintas formas de ver el mundo que nos da la diversidad lingüística.
		</p>
		<p>
			<b>Lenguaraz</b> impulsará la lectura y la literatura organizando ponencias y diálogos con autores/as, editores/as, traductores,
			críticos/as y otros/as profesionales del mundo del libro. Se promoverá la lectura en castellano pero también en las lenguas cooficiales de
			España y, dado nuestro en foque plurilingüístico, acercaremos al público lector la riqueza de las ediciones bilingües y de los mundo
			literarios más allá de nuestras fronteras.
		</p>
		<h3>Edición 2025, el italiano</h3>
		<p>
			Cada año, <b>Lenguaraz</b> tendrá una lengua invitada, de forma que ese universo lingüístico se convierta en el leitmotiv del festival,
			entendiendo que la lectura y las letras españolas se enriquecen al ponerlas en relación con otras literaturas. En esta{" "}
			<a href="/el-programa">primera edición</a>, la lengua invitada será el italiano, una de nuestras lenguas hermanas mediterráneas, por lo
			que habrá ponencias sobre el estado editorial en este idioma, diálogos con autores italianos y presentaciones de ediciones bilingües
			español-italiano.
		</p>
		<p>
			<b>Lenguaraz</b> tendrá un fuerte compromiso social, que se manifestará en su esfuerzo de llevar la cultura allá donde más se necesite.
		</p>
	</RichText>
);

export const Component = {
	args: {
		children: Example,
		label: "Segunda edición - Febrero 2027",
		title: "¿Qué es Lenguaraz?",
		pathname: "/el-festival",
		variant: "narrow"
	},
	argTypes: {
		label: { control: "text" },
		title: { control: "text" },
		pathname: { control: "text" },
		variant: { control: "radio", options: ["default", "narrow"] }
	},
	render: (args: Record<string, unknown>) => <DetailsPage {...(args as any)} />
};
