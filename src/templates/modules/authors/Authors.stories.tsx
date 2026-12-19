import { Authors } from "./Authors";

export default {
	title: "Templates/Authors",
	component: Authors,
	parameters: {
		layout: "fullscreen"
	}
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Authors {...args} />
};
