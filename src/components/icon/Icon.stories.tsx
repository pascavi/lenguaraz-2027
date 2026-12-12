import { Icon, ICON_CODENAMES } from "@/components";

export default {
	title: "Components/Icon",
	component: Icon,
	argTypes: { codename: { control: { type: "select" }, options: ICON_CODENAMES } }
};

export const Component = {
	args: { codename: "burger", size: "24" }
};

export const Showcase = {
	argTypes: { codename: { control: false }, size: { control: false } },
	render: () => (
		<div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
			<h4>16px</h4>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
				{ICON_CODENAMES.map(codename => (
					<div key={codename} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", width: "80px" }}>
						<Icon codename={codename} size="16" />
						<span style={{ fontSize: "12px", textAlign: "center" }}>{codename}</span>
					</div>
				))}
			</div>
			<h4>24px</h4>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
				{ICON_CODENAMES.map(codename => (
					<div key={codename} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", width: "80px" }}>
						<Icon codename={codename} size="24" />
						<span style={{ fontSize: "12px", textAlign: "center" }}>{codename}</span>
					</div>
				))}
			</div>
			<h4>Social</h4>
			<div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
				{ICON_CODENAMES.map(codename => (
					<div key={codename} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", width: "80px" }}>
						<Icon codename={codename} size="24" />
						<span style={{ fontSize: "12px", textAlign: "center" }}>{codename}</span>
					</div>
				))}
			</div>
		</div>
	)
};
