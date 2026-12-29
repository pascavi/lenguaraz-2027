import { RichText } from "@/components";
import styles from "./Project.module.css";

export const Project = () => {
	return (
		<section className={styles.project} aria-label="El proyecto">
			<RichText>
				<p>
					El festival Lenguaraz es una idea de Jorge Ollero desarrollada en colaboración con Ana Sánchez y la librería{" "}
					<a href="https://www.educania.com" target="_blank" rel="noreferrer">
						Educania
					</a>{" "}
					de La Fábrica de Ilusiones S.L. Este proyecto ha recibido una ayuda del Ministerio de Cultura a través de la Dirección General del
					Libro, del Cómic y de la Lectura en su convocatoria de 2025.
				</p>
				<p>
					Lenguaraz un festival de literatura en el que también se tratan temáticas como la lingüística, la traducción e interpretación, la
					etnología del lenguaje, las ciencias de la comunicación, la política, el pensamiento y el arte.
				</p>
				<p>
					Puedes ponerte en contacto con nostros a traves del email{" "}
					<b>
						<a href="mailto:lenguarazfest@gmail.com">lenguarazfest@gmail.com</a>
					</b>
					.
				</p>
				<h2 id="agradecimientos">Agradecimientos</h2>
				<p>
					Gracias a todas las personas que han hecho posible este proyecto, desde los autores y autoras que participan, hasta el equipo
					técnico y organizativo, así como a las instituciones y patrocinadores que apoyan la iniciativa.
				</p>
				<p>
					La imagen gráfica del festival ha sido diseñada por{" "}
					<a href="https://malisia.net" target="_blank" rel="noreferrer">
						Malisia
					</a>
					. El lema del festival, &quot;Donde las lenguas son casas abiertas&quot;, procede de un poema de{" "}
					<a href="https://www.lacasaconlibros.com/" target="_blank" rel="noreferrer">
						Luis Melgarejo
					</a>
					. Agradecer especialmente su colaboración a los profesores de la Facultad de Letras de la Universidad de Murcia, así como al
					departamento de italiano de la Escuela Oficial de Idiomas de Murcia.
				</p>
			</RichText>
		</section>
	);
};
