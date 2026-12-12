import { Header } from "./Header";

export default {
	title: "Templates/Header",
	component: Header,
	parameters: {
		layout: "fullscreen"
	}
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Header {...args} />
};
