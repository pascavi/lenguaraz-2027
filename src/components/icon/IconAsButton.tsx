import { Icon } from "./Icon";
import type { IconCodename } from "./Icon";
import styles from "./Icon.module.css";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	codename: IconCodename;
	size?: "48" | "36" | "32" | "24" | "20" | "16";
	className?: string;
};

export function IconAsButton({ codename, size = "24", className, onClick, ...rest }: Props) {
	const classNames = [styles["icon-as-button"], className || ""].join(" ");
	return (
		<button type="button" className={classNames} onClick={onClick} {...rest}>
			<Icon codename={codename} size={size} />
		</button>
	);
}
