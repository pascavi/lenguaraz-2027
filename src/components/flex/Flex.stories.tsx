import { Flex } from "@/components";

export default {
	title: "Components/Flex",
	component: Flex,
	argTypes: {
		direction: { control: { type: "select" }, options: ["row", "column"] },
		align: { control: { type: "select" }, options: ["start", "center", "end", "stretch"] },
		justify: { control: { type: "select" }, options: ["start", "center", "end", "between", "around"] },
		gap: { control: { type: "select" }, options: ["none", "8", "16", "24", "32", "80"] },
		width: { control: { type: "select" }, options: ["full", "max-content"] },
		children: { control: false }
	}
};

export const Component = {
	args: { direction: "row", align: "start", justify: "start", gap: "16", className: "custom-class" },
	render: args => {
		const Cell = ({ children, height, background = "white" }: { children: React.ReactNode; height: number; background?: string }) => (
			<Flex cols="3" style={{ minHeight: `${height}px`, background, borderRadius: "6px", padding: "1rem" }}>
				{children}
			</Flex>
		);
		return (
			<div style={{ background: "var(--fi-surface-default)", padding: "1rem", maxWidth: "80rem" }}>
				<Flex {...args} style={{ outline: "2px dashed #CCC" }}>
					<Cell height={100} background="var(--fi-surface-highlight-neutral)">
						Item 1
					</Cell>
					<Cell height={150}>Item 2</Cell>
					<Cell height={125}>Item 3</Cell>
				</Flex>
			</div>
		);
	}
};

export const Columns = {
	render: () => {
		const combos = ["3,9", "4,8", "5,7", "6,6"];
		const FlexCell = ({ children, basis }: { children: React.ReactNode; basis: string }) => (
			<Flex cols={basis as any} style={{ minHeight: `12rem`, background: "lightgrey", borderRadius: "6px", padding: "1rem" }}>
				{children}
			</Flex>
		);
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: "2rem", width: "100%", maxWidth: "80rem" }}>
				{combos.map(combo => {
					const [left, right] = combo.split(",");
					return (
						<div key={`${left}-${right}`} style={{ outline: "2px dashed #CCC", width: "40rem" }}>
							<Flex direction="row" gap="16" align="start" justify="start">
								<FlexCell basis={left}>Left ({left})</FlexCell>
								<FlexCell basis={right}>Right ({right})</FlexCell>
							</Flex>
						</div>
					);
				})}
			</div>
		);
	}
};
