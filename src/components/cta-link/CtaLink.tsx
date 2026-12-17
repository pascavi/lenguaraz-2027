import { Icon } from "../icon/Icon";
import styles from "./CtaLink.module.css";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
	children?: React.ReactNode;
	text?: string;
};

/**
 * CtaLink component: A call-to-action link with an uppercase label and right arrow.
 */
export function CtaLink(props: Props) {
	const { children, text, className, ...rest } = props;

	const classNames = [styles["cta-link"], className].filter(Boolean).join(" ");

	return (
		<a className={classNames} {...rest}>
			<span>{text || children}</span>
			<Icon codename="arrow-right" size="16" className={styles.arrow} aria-hidden="true" />
		</a>
	);
}
