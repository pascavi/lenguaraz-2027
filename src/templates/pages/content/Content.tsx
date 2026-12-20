import styles from "./Content.module.css";
import { Footer, Header } from "@/templates";

type Props = {
	children?: React.ReactNode;
	className?: string;
	label?: React.ReactNode;
	title?: React.ReactNode;
};

export const Content = ({ children, className, label = "Segunda edición - Febrero 2027", title = "¿Qué es Lenguaraz?" }: Props) => {
	return (
		<>
			<Header title={title} label={label} />
			<div className={[styles.content, className].filter(Boolean).join(" ")}>{children}</div>
			<Footer />
		</>
	);
};
