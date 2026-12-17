import { InvitedAuthors } from "./InvitedAuthors";

export default {
	title: "Templates/InvitedAuthors",
	component: InvitedAuthors,
	parameters: {
		layout: "fullscreen"
	}
};

export const Component = {
	args: {},
	render: (args: Record<string, unknown>) => <InvitedAuthors {...args} />
};
