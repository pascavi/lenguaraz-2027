import { Highlights } from "./Highlights";

export default {
	title: "Templates/Highlights",
	component: Highlights,
	parameters: {
		layout: "fullscreen"
	}
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Highlights {...args} />
};
