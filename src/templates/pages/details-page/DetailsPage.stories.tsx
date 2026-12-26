import { DetailsPage, Program } from "@/templates";
import { Content as FestivalContent } from "@/app/el-festival/content";

export default {
	title: "Pages/DetailsPage",
	component: DetailsPage,
	parameters: {
		layout: "fullscreen"
	}
};

export const Festival = {
	args: {
		children: <FestivalContent />,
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

export const Programa = {
	args: {
		children: <Program />,
		label: "Segunda edición - El francés",
		title: "El programa",
		pathname: "/el-programa",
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
