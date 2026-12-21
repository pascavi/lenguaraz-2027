import { Highlights } from "./Highlights";

export default {
	title: "Templates/Highlights",
	component: Highlights
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Highlights {...args} />
};
