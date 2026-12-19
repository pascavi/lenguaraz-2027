import { Grid } from "@/components";

export default {
	title: "Components/Grid",
	component: Grid,
	argTypes: {
		gap: { control: { type: "select" }, options: ["0", "8", "16", "24", "32", "80"] },
		rowsGap: { control: { type: "select" }, options: ["0", "8", "16", "24", "32", "80"] },
		cols: { control: { type: "select" }, options: ["1", "2", "3", "4", "6", "12"] },
		children: { control: false }
	}
};

export const Component = {
	args: { gap: "16", cols: "3", className: "custom-class" },
	render: (args: React.ComponentProps<typeof Grid>) => (
		<Grid {...args}>
			<div style={{ minHeight: "8rem", background: "lightgrey", padding: "1rem" }}>Item 1</div>
			<div style={{ minHeight: "8rem", background: "lightgrey", padding: "1rem" }}>Item 2</div>
			<div style={{ minHeight: "8rem", background: "lightgrey", padding: "1rem" }}>Item 3</div>
		</Grid>
	)
};
