import { Home } from "./Home";

export default {
	title: "Pages/Home",
	component: Home,
	parameters: {
		layout: "fullscreen"
	}
};

export const Default = {
	args: {},
	render: (args: Record<string, unknown>) => <Home {...args} />
};
