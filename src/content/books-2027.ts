const books = [
	{
		title: "Pueblo blanco azul",
		authorLabel: "Autora",
		authors: ["Azahara Palomeque"],
		publisher: "Cabaret Voltaire",
		image: "/images/books/pueblo-blanco-azul.webp",
		description:
			"Elaia vuelve al pueblo andaluz de su familia para escribir una novela. Al reconstruir cómo vivieron los suyos la guerra y la dictadura, se enfrenta a una ausencia que todavía le duele: la de su abuela, de quien no pudo despedirse.",
		link: "https://www.cabaretvoltaire.es/pueblo-blanco-azul",
		rank: 3
	},
	{
		title: "Obras de Henri Michaux",
		authorLabel: "Autor",
		authors: ["Henri Michaux"],
		publisher: "Pre-Textos, Vaso Roto, Edicions Poncianes",
		image: "https://imagessl8.casadellibro.com/a/l/t1/38/9788418693038.jpg",
		description:
			"Henri Michaux recorre países reales e imaginarios y se adentra en los paisajes de la mente. En sus poemas, relatos de viaje y dibujos, el humor y la inquietud acompañan una pregunta: ¿cuántas formas hay de ser uno mismo?",
		link: "https://www.casadellibro.com/libro-miserable-miracle-la-mescalina/9788418693038/12653518",
		rank: 2
	},
	{
		title: "Erótica de la percepción",
		authorLabel: "Autor",
		authors: ["Juan Arnau"],
		publisher: "Galaxia Gutenberg",
		image: "/images/books/erotica-de-la-percepcion.webp",
		description:
			"¿Qué relación hay entre contemplar el mundo y crearlo? Juan Arnau parte de una antigua idea de la filosofía india para explorar esa pregunta en las obras de poetas y pensadores como Valéry, Wilde, Kierkegaard y Tagore.",
		link: "https://www.galaxiagutenberg.com/producto/erotica-de-la-percepcion/",
		rank: 1
	},
	{
		title: "Almas con pies desnudos",
		authorLabel: "Autora",
		authors: ["Maram el Masri"],
		publisher: "Círculo de Poesía Ediciones",
		image: "/images/books/almas-con-pies-desnudos.webp",
		description:
			"En estos poemas, las mujeres que sufren violencia tienen nombre y voz propia. A través de breves escenas de la vida cotidiana, Maram el Masri muestra cómo el miedo y la soledad se instalan en los espacios más íntimos.",
		link: "https://circulodepoesia.com/libreria/almas-con-pies-desnudos/",
		rank: 2
	},
	{
		title: "Día de mareas",
		authorLabel: "Autora",
		authors: ["Maylis de Kerangal"],
		publisher: "Anagrama",
		image: "/images/books/dia-de-mareas.webp",
		description:
			"En el bolsillo de un hombre hallado muerto en una playa de Le Havre aparece una entrada de cine con un teléfono escrito al dorso. El número pertenece a una actriz de doblaje que, al regresar a la ciudad para identificar al desconocido, vuelve sobre su propia historia.",
		link: "https://www.anagrama-ed.es/libro/panorama-de-narrativas/dia-de-mareas/9788433951137/PN_1190",
		rank: 2
	},
	{
		title: "Tomar partido",
		authorLabel: "Autora",
		authors: ["Mariola Urrea"],
		publisher: "Plankton Press",
		image: "/images/books/tomar-partido.webp",
		description:
			"En más de cien artículos publicados entre 2018 y 2024, Mariola Urrea analiza debates que han marcado la política española y europea. La independencia judicial, la reforma constitucional y la guerra de Ucrania son algunos de los asuntos sobre los que toma posición.",
		link: "https://plankton.press/libros/tomar-partido/",
		rank: 2
	},
	{
		title: "Matrioskas",
		authorLabel: "Autora",
		authors: ["Marta Carnicero"],
		publisher: "Acantilado",
		image: "/images/books/matrioskas.webp",
		description:
			"Hana vive lejos de su país y evita los vínculos que podrían hacerle daño. A dos mil kilómetros, Sara acaba de cumplir dieciocho años y quiere decidir su futuro. A medida que sus caminos se acercan, ambas descubren las huellas que dejó la guerra de Bosnia en sus vidas.",
		link: "https://www.acantilado.es/catalogo/matrioskas/",
		rank: 3
	},
	{
		title: "Yo estoy en la imagen",
		authorLabel: "Autor",
		authors: ["Miguel Ángel Hernández"],
		publisher: "Acantilado",
		image: "/images/books/yo-estoy-en-la-imagen.webp",
		description:
			"Miguel Ángel Hernández entrelaza recuerdos personales, ficción y crítica de arte para indagar en lo que sucede cuando miramos una imagen. Sus textos exploran el papel de la fotografía en el duelo y la responsabilidad de quien observa la vida ajena.",
		link: "https://www.acantilado.es/catalogo/yo-estoy-en-la-imagen/",
		rank: 3
	},
	{
		title: "De la sociología de la descolonización al nuevo antiimperialismo decolonial",
		authorLabel: "Autor",
		authors: ["Ramón Grosfoguel"],
		publisher: "Akal",
		image: "https://www.akal.com/media/akal/images/thumbs/cover-52434-236x363.jpg",
		description:
			"Ramón Grosfoguel recorre la historia del pensamiento decolonial desde sus raíces en las luchas antiimperialistas y la obra de autores afrocaribeños. A partir de la experiencia latinoamericana, examina las alternativas al neoliberalismo.",
		link: "https://www.akal.com/libro/de-la-sociologia-de-la-descolonizacion-al-nuevo-antiimperialismo-decolonial_52434/",
		rank: 4
	},
	{
		title: "Europa encadenada",
		authorLabel: "Autor",
		authors: ["Sami Naïr"],
		publisher: "Galaxia Gutenberg",
		image: "/images/books/europa-encadenada.webp",
		description:
			"Sami Naïr examina la distancia entre el proyecto de una Europa solidaria y las políticas económicas de la Unión Europea. El politólogo explica cómo la prioridad concedida a la competencia ha limitado la capacidad de los países miembros para impulsar políticas sociales comunes.",
		link: "https://www.galaxiagutenberg.com/producto/europa-encadenada/",
		rank: 1
	}
] as const;

export const BOOKS_2027 = books.toSorted((a, b) => a.rank - b.rank);
