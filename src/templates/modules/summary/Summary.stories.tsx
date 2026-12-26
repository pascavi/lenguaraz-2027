import { Summary } from "./Summary";

export default {
	title: "Templates/Summary",
	component: Summary
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Summary {...args} />
};
