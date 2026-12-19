import { createElement, useMemo } from "react";
import styles from "./Grid.module.css";

type GapString = "0" | "4" | "8" | "12" | "16" | "20" | "24" | "32" | "36" | "40" | "48" | "56" | "60" | "64" | "72" | "80";
type GapNumber = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 36 | 40 | 48 | 56 | 60 | 64 | 72 | 80;
type Gap = GapString | GapNumber;
type ColumnString = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12";
type ColumnNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
type Columns = ColumnString | ColumnNumber;

interface Props extends React.HTMLAttributes<HTMLElement> {
	as?: "div" | "section" | "article" | "aside" | "main" | "header" | "footer" | "nav" | "ul" | "li";
	ref?: React.Ref<HTMLElement>;
	gap?: Gap | Gap[] | Record<string, Gap>;
	rowsGap?: Gap | Gap[] | Record<string, Gap>;
	cols?: Columns | Columns[] | Record<string, Columns>;
	children?: React.ReactNode;
	className?: string;
}

/**
 * Grid component: A utility component for CSS grid layouts.
 */
export function Grid({ as = "div", ref, gap, rowsGap, cols, children, className, ...rest }: Props) {
	const classNames = useMemo(() => {
		const gapClasses = getClassNamesForProp("gap", gap);
		const rowsGapClasses = getClassNamesForProp("rows-gap", rowsGap);
		const colsClasses = getClassNamesForProp("cols", cols);
		return [styles.grid, ...gapClasses, ...rowsGapClasses, ...colsClasses, className].filter(Boolean).join(" ");
	}, [gap, rowsGap, cols, className]);

	return createElement(as, { ref, className: classNames, ...rest }, children);
}

const BREAKPOINTS_SUFFIX = ["", "-for-md", "-for-lg", "-for-xl", ""];
const getClassNamesForProp = (propName: string, propValue: any) => {
	if (propValue == null) return [];
	const asArrayFromString = ["string", "number"].includes(typeof propValue) ? [propValue.toString()] : null;
	const asArrayFromObj = [propValue.sm, propValue.md, propValue.lg, propValue.xl, propValue.xxl];
	const asArray = Array.isArray(propValue) ? propValue : asArrayFromString || asArrayFromObj;
	return asArray.map((value, i) => styles[`${propName}-${value}${BREAKPOINTS_SUFFIX[i]}`]).filter(Boolean);
};
