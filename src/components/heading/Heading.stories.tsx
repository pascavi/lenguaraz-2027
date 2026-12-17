import { Heading } from "@/components";

export default {
	title: "Components/Heading",
	component: Heading
};

export const Component = {
	args: { children: "Lorem ipsum dolor sit amet", size: "large", font: "primary" },
	argTypes: {
		size: {
			control: { type: "select" },
			options: ["hero-title", "page-title", "xlarge", "large", "medium", "small", "xsmall"]
		},
		font: {
			control: { type: "inline-radio" },
			options: ["primary", "secondary"]
		}
	}
};

export const Showcase = {
	argTypes: { children: { control: false }, size: { control: false }, font: { control: false } },
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
			<Heading size="hero-title">This is heading hero-title</Heading>
			<Heading size="page-title">This is heading page-title</Heading>
			<Heading size="xlarge">This is heading xlarge</Heading>
			<Heading size="large">This is heading large</Heading>
			<Heading size="medium">This is heading medium</Heading>
			<Heading size="small">This is heading small</Heading>
			<Heading size="xsmall">This is heading xsmall</Heading>
			<Heading size="large" font="secondary">
				This is heading large with secondary font
			</Heading>
		</div>
	)
};
