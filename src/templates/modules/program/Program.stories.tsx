import { Program } from "./Program";

export default {
	title: "Templates/Program",
	component: Program
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Program {...args} />
};
