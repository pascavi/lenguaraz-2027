import { CtaLink } from "@/components";

export default {
	title: "Components/CtaLink",
	component: CtaLink
};

export const Component = {
	args: {
		text: "Leer más",
		href: "#"
	}
};

export const TextProp = {
	render: () => <CtaLink text="Ver todos los libros" href="#" />
};
