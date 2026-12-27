import { useMemo, createElement } from "react";
import styles from "./Text.module.css";

type Props = {
	size?: "xlarge" | "large" | "regular" | "small" | "xsmall" | "tiny"; // 24, 18, 16, 14, 14, 12
	as?: "span" | "p" | "div";
	font?: "primary" | "secondary";
	text?: string;
	bold?: boolean;
	nowrap?: boolean;
	transform?: "uppercase" | "lowercase" | "capitalize";
	children: React.ReactNode;
	className?: string;
};

/**
 * Text component: A utility component for rendering text with different styles
 * @param {Props} props - The props for the Text component
 */
export function Text(props: Props) {
	const { size = "regular", children, as = "span", font = "primary", text, bold, nowrap, className, transform } = props;
	// Compute class names
	const classNames = useMemo(() => {
		return [
			styles[CLASSNAMES[size]],
			bold ? styles["txt-bold"] : "txt",
			font === "secondary" ? styles.secondary : undefined,
			nowrap && styles["nowrap"],
			transform && styles[`txt-${transform}`],
			className
		]
			.filter(Boolean)
			.join(" ");
	}, [size, bold, font, nowrap, transform, className]);

	// Render the text element
	return createElement(as, { className: classNames }, text || children);
}

const CLASSNAMES = { xlarge: "xl", large: "lg", regular: "md", small: "sm", xsmall: "xs", tiny: "xxs" };
