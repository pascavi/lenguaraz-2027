import { Text } from "@/components";

export default {
	title: "Components/Text",
	component: Text
};

export const Component = {
	args: { children: "Lorem ipsum dolor sit amet", size: "large" },
	argTypes: {
		size: {
			control: { type: "select" },
			options: ["xlarge", "large", "regular", "small", "xsmall", "tiny"]
		}
	}
};

export const Showcase = {
	argTypes: { children: { control: false }, size: { control: false } },
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
			<Text size="xlarge">This the text extra large type 24px</Text>
			<Text size="large">This the text large type 18px</Text>
			<Text size="regular">This the text regular type 16px</Text>
			<Text size="small">This the text small type 14px</Text>
			<Text size="xsmall">This the text xsmall type 14px</Text>
			<Text size="tiny">This the text tiny type 12px</Text>
		</div>
	)
};
