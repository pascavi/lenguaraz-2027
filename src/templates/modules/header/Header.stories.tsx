import { Header } from "./Header";

export default {
	title: "Templates/Header",
	component: Header,
	parameters: {
		layout: "fullscreen"
	}
};

export const Home = {
	args: {
		variant: "home"
	},
	render: (args: Record<string, unknown>) => <Header {...args} />
};

export const Default = {
	args: {
		variant: "default",
		label: "Segunda Edición - Febrero 2027",
		title: "¿Qué es Lenguaraz?"
	},
	argTypes: {
		variant: { control: false },
		label: { control: "text" },
		title: { control: "text" }
	},
	render: (args: Record<string, unknown>) => <Header {...args} />
};
