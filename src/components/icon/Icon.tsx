import { useMemo } from "react";
import styles from "./Icon.module.css";

type Props = {
	codename: IconCodename;
	size?: "48" | "36" | "32" | "24" | "20" | "16";
	ariaLabel?: string;
	className?: string;
} & React.SVGProps<SVGSVGElement>;

/**
 * Icon component: A utility component for rendering single colour icons
 * @param {Props} props - The props for the Icon component
 */
export function Icon(props: Props) {
	const { codename, size, ariaLabel, className, ...rest } = props;
	const { classNames } = useMemo(() => {
		const sizeClass = ["48", "36", "32", "24", "20", "16"].includes(size) ? `size-${size}` : "size-24";
		const classNames = [styles["icon"], styles[sizeClass], className].filter(Boolean).join(" ");
		return { classNames };
	}, [size, className]);

	return (
		<svg className={classNames} aria-label={ariaLabel || ""} {...rest} data-size={size}>
			<use href={`/svg/icons.svg#${codename}`} />
		</svg>
	);
}

export const ICON_CODENAMES = ["burger", "instagram", "bluesky", "facebook", "share", "location", "calendar", "arrow-right"] as const;

export type IconCodename = (typeof ICON_CODENAMES)[number];
