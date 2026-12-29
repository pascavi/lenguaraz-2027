import { RichText } from "@/components";
import styles from "./Website.module.css";

export const Website = () => {
	return (
		<section className={styles.website} aria-label="La web del Lenguaraz">
			<RichText>
				<p>
					Detrás de lenguarazfest.com está La Fábrica de Ilusiones S.L. y el equipo encargado de dar vida y gestionar este espacio. Para que
					sepas exactamente quiénes somos y puedas encontrarnos fácilmente si nos necesitas, aquí tienes nuestros datos:
				</p>
				<ul className={styles["green-card"]}>
					<li>
						<b>Quiénes somos:</b> La Fábrica de Ilusiones S.L.
					</li>
					<li>
						<b>CIF:</b> B42791962
					</li>
					<li>
						<b>Dónde estamos:</b> Calle Sociedad 10, 30004, Murcia.
					</li>
					<li>
						<b>Escríbenos:</b> lenguarazfest@gmail.com
					</li>
				</ul>
				<p>
					Si tienes cualquier pregunta, idea o simplemente quieres hablar con nosotros sobre el festival o la web, mándanos un correo sin
					dudarlo.
				</p>

				<h2 id="privacidad">Privacidad</h2>
				<p>
					En esta página web nos tomamos muy en serio tu privacidad y tu derecho a navegar por internet de forma libre y anónima. Por ello,
					nuestra plataforma está diseñada bajo un estricto principio de cero recopilación de datos: en ningún momento almacenamos,
					procesamos ni registramos información personal de los usuarios, ni mucho menos la cedemos, vendemos o compartimos con terceros o
					redes publicitarias. Además, para garantizar una experiencia completamente transparente y libre de rastreo, este sitio web no hace
					uso de cookies —ni propias ni de terceros— ni de ninguna otra tecnología de seguimiento similar, permitiéndote acceder a todo el
					contenido de manera directa y sin necesidad de aceptar molestos avisos de privacidad.
				</p>
				<h2 id="accesibilidad">Accesibilidad</h2>
				<p>
					Esta página web ha sido concebida y desarrollada con un firme compromiso hacia la inclusión digital, con el objetivo de ofrecer
					una experiencia accesible, clara y plenamente usable para el mayor número de personas posible, independientemente de sus
					capacidades, el dispositivo que utilicen o el contexto en el que naveguen. Para lograrlo, se han implementado rigurosamente las
					Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1 en su nivel AA, asegurando aspectos fundamentales como un contraste de
					colores adecuado, una estructura semántica ordenada y la compatibilidad con lectores de pantalla y la navegación mediante teclado.
				</p>
			</RichText>
		</section>
	);
};
