import { Flex } from "../flex/Flex";
import styles from "./Breadcrumb.module.css";

export type BreadcrumbItem = {
	label: React.ReactNode;
	href?: string;
};

type Props = {
	pathname?: string;
	items?: BreadcrumbItem[];
	className?: string;
};

export const Breadcrumb = ({ pathname, items, className }: Props) => {
	const resolvedItems = pathname ? BREADCRUMBS[pathname] || [] : items || [];

	return (
		<nav className={[styles.breadcrumb, className].filter(Boolean).join(" ")} aria-label="Ubicación actual">
			<Flex as="ol" align="center" gap="12" className={styles.breadcrumbList}>
				{resolvedItems.map((item, index) => (
					<li key={`${String(item.label)}-${index}`} aria-current={index === resolvedItems.length - 1 ? "page" : undefined}>
						{item.href && index !== resolvedItems.length - 1 ? <a href={item.href}>{item.label}</a> : item.label}
					</li>
				))}
			</Flex>
		</nav>
	);
};

export const BREADCRUMBS: Record<string, BreadcrumbItem[]> = {
	"/el-festival": [{ label: "Inicio", href: "/" }, { label: "El festival" }],
	"/los-libros": [{ label: "Inicio", href: "/" }, { label: "Los libros" }],
	"/el-programa": [{ label: "Inicio", href: "/" }, { label: "El programa" }],
	"/el-proyecto": [{ label: "Inicio", href: "/" }, { label: "El proyecto" }],
	"/la-web": [{ label: "Inicio", href: "/" }, { label: "Sobre esta web" }]
};
