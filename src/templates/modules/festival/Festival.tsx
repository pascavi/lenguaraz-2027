import { RichText } from "@/components";
import styles from "./Festival.module.css";

export const Festival = () => {
	return (
		<section className={styles.festival} aria-label="El festival">
			<RichText>
				<p data-id="intro">
					Es un festival de literatura en el que también trataremos temáticas como la lingüística, la traducción e interpretación, la
					etnología del lenguaje, las ciencias de la comunicación, la política, el pensamiento y el arte.
				</p>
				<p>
					Creemos firmemente que las lenguas han de ser puentes y no muros. Entendemos que las lenguas que existen en el mundo ensanchan
					nuestra realidad y enriquecen nuestro pensamiento. Estamos convencidas de que, como dice el verso de{" "}
					<a href="https://www.lacasaconlibros.com/" target="_blank" rel="noreferrer">
						Luis Melgarejo
					</a>
					, «las lenguas son casas abiertas» y, por ello, <b>Lenguaraz</b> será un espacio de promoción de la lectura centrado en todo lo
					que tenga que ver con las lenguas y las distintas formas de ver el mundo que nos da la diversidad lingüística.
				</p>
				<p>
					<b>Lenguaraz</b> impulsará la lectura y la literatura organizando ponencias y diálogos con autores/as, editores/as, traductores,
					críticos/as y otros/as profesionales del mundo del libro. Se promoverá la lectura en castellano pero también en las lenguas
					cooficiales de España y, dado nuestro en foque plurilingüístico, acercaremos al público lector la riqueza de las ediciones
					bilingües y de los mundo literarios más allá de nuestras fronteras.
				</p>
				<p>
					Cada año, <b>Lenguaraz</b> tendrá una lengua invitada, de forma que ese universo lingüístico se convierta en el leitmotiv del
					festival, entendiendo que la lectura y las letras españolas se enriquecen al ponerlas en relación con otras literaturas.
					<br />
					<b>Lenguaraz</b> tendrá un fuerte compromiso social, que se manifestará en su esfuerzo de llevar la cultura allá donde más se
					necesite.
					<picture>
						<img src="/svg/isotipo.svg" alt="Isotipo de Lenguaraz" width="300" data-id="isotipo" />
					</picture>
				</p>
				<h2>Noviembre 2025, el italiano</h2>
				<p>
					La primera edición de <b>Lenguaraz</b> se celebró en Murcia del 5 al 9 de noviembre de 2025, con el italiano, una de nuestras
					lenguas hermanas mediterráneas, como protagonista. El Museo de Bellas Artes acogió buena parte de un programa que llegó también al
					Centro Penitenciario, con una conversación sobre justicia restaurativa en torno a <i>Il libro dell&apos;incontro</i>.
				</p>
				<p>
					Hubo presentaciones de ediciones bilingües en italiano, euskera y valenciano, diálogos sobre la lengua y la narrativa italianas y
					el fenómeno Elena Ferrante, cuentacuentos, una fiesta flamenca y una charla sobre viejos y nuevos autoritarismos. Nos acompañaron,
					entre otras voces, Lola López Mondéjar, Miguel Ángel Hernández, Valentina Colonna, Steven Forti y Enric Juliana.
				</p>
				<h2>Febrero 2027, el francés</h2>
				<p>
					La segunda edición de <b>Lenguaraz</b> se celebrará del 4 al 7 de febrero de 2027 en el Museo de Bellas Artes de Murcia (MUBAM),
					con el francés como lengua protagonista. Serán cuatro días para conversar sobre territorio y desigualdad social, filosofía,
					poéticas del cuerpo y la memoria, escrituras para habitar el presente y el futuro de la democracia.
				</p>
				<p>
					Nos acompañarán, entre otras voces, Maram El Musri, Azahara Palomeque, Marta Carnicero, Miguel Ángel Hernández, Juan Arnau y Sami
					Naïr. Consulta todas las sesiones en <a href="/el-programa">el programa</a>.
				</p>
			</RichText>
		</section>
	);
};
