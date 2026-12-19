import { Footer } from "./Footer";

export default {
	title: "Templates/Footer",
	component: Footer,
	parameters: {
		layout: "fullscreen"
	}
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <Footer {...args} />
};
