import { Breadcrumb } from "./Breadcrumb";

export default {
	title: "Components/Breadcrumb",
	component: Breadcrumb
};

export const Component = {
	args: {
		pathname: "/el-festival"
	},
	render: (args: Record<string, unknown>) => <Breadcrumb {...args} />
};
