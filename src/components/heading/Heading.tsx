import { createElement } from "react";
import styles from "./Heading.module.css";

type Props = {
	size?: "hero-title" | "page-title" | "xlarge" | "large" | "medium" | "small" | "xsmall";
	as?: "strong" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
	font?: "primary" | "secondary";
	className?: string;
	href?: string;
	id?: string;
	children: React.ReactNode;
};

/**
 * Heading component: A utility component for rendering headings with different styles
 * @param {Props} props - The props for the Heading component
 */
export function Heading(props: Props) {
	const { size = "large", children, as = "h2", font = "primary", className, href, id } = props;
	const fontClassName = font === "secondary" ? styles.secondary : undefined;
	const classNames = [styles.heading, styles[CLASSNAMES[size]], fontClassName, !href ? className : undefined].filter(Boolean).join(" ");

	// Render the heading element
	if (href) {
		return (
			<a
				href={href}
				className={[styles.link, "gtm-linkclick", className].filter(Boolean).join(" ")}
				target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
				rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
			>
				{createElement(as, { className: classNames }, children)}
			</a>
		);
	}
	return createElement(as, { className: classNames, id }, children);
}

const CLASSNAMES = {
	"hero-title": "xxxl",
	"page-title": "xxl",
	"xlarge": "xl",
	"large": "lg",
	"medium": "md",
	"small": "sm",
	"xsmall": "xs"
};
