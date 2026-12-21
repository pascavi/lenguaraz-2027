import { useMemo, createElement } from "react";
import styles from "./Flex.module.css";

type Direction = "row" | "column" | "row-reverse" | "column-reverse";
type Align = "start" | "center" | "end" | "stretch";
type Justify = "start" | "center" | "end" | "between";
type GapString = "0" | "4" | "8" | "12" | "16" | "20" | "24" | "32" | "36" | "40" | "48" | "56" | "60" | "64" | "72" | "80";
type GapNumber = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 36 | 40 | 48 | 56 | 60 | 64 | 72 | 80;
type Gap = GapString | GapNumber;
type Columns = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

interface Props extends React.HTMLAttributes<HTMLDivElement> {
	as?: "div" | "section" | "article" | "aside" | "main" | "header" | "footer" | "nav" | "ul" | "li" | "ol";
	ref?: React.Ref<HTMLElement>;
	direction?: Direction | Direction[] | Record<string, Direction>;
	align?: Align | Align[] | Record<string, Align>;
	justify?: Justify | Justify[] | Record<string, Justify>;
	gap?: Gap | Gap[] | Record<string, Gap>;
	cols?: Columns | Columns[] | Record<string, Columns>;
	flexGrow?: "0" | "1";
	flexWrap?: boolean;
	children?: React.ReactNode;
	className?: string;
}

/**
 * Flex component: A utility component for managing template layout using flexbox
 * @param {Props} props - The props for the Flex component
 */
export function Flex(props: Props) {
	const { as, ref, direction, align, justify, gap, cols, flexGrow, flexWrap, children, className, ...rest } = props;

	// Compute class names
	const classNames = useMemo(() => {
		const dirClasses = getClassNamesForProp("dir", direction || "row");
		const alignClasses = getClassNamesForProp("align", align);
		const gapClasses = getClassNamesForProp("gap", gap);
		const colsClasses = getClassNamesForProp("cols", cols);
		const justifyClasses = getClassNamesForProp("justify", justify);
		const otherClasses = [flexGrow && styles[`grow-${flexGrow}`], flexWrap && styles.wrap];
		const all = [...otherClasses, ...dirClasses, ...alignClasses, ...justifyClasses, ...gapClasses, ...colsClasses, className];
		return all.filter(Boolean).join(" ");
	}, [direction, align, gap, cols, justify, flexGrow, flexWrap, className]);

	// Render the flex container
	return createElement(as || "div", { ref, className: classNames, ...rest }, children);
}

const BREAKPOINTS_SUFFIX = ["", "-for-md", "-for-lg", "-for-xl", ""];
const getClassNamesForProp = (propName: string, propValue: any) => {
	if (!propValue) return [];
	const asArrayFromString = ["string", "number"].includes(typeof propValue) ? [propValue.toString()] : null;
	const asArrayFromObj = [propValue.sm, propValue.md, propValue.lg, propValue.xl, propValue.xxl];
	const asArray = Array.isArray(propValue) ? propValue : asArrayFromString || asArrayFromObj;
	return asArray.map((value, i) => styles[`${propName}-${value}${BREAKPOINTS_SUFFIX[i]}`]).filter(Boolean);
};
