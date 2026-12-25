import { Breadcrumb, Flex } from "@/components";
import { Footer, Header } from "@/templates";
import styles from "./DetailsPage.module.css";

export type DetailsPageVariant = "default" | "narrow";

type Props = {
	children?: React.ReactNode;
	label: React.ReactNode;
	title: React.ReactNode;
	pathname?: string;
	variant?: DetailsPageVariant;
};

export const DetailsPage = ({ children, label, title, pathname, variant = "default" }: Props) => {
	return (
		<>
			<Header title={title} label={label} pathname={pathname} />
			<div className={styles.container}>
				<Flex direction="column" gap="32" className={[styles.content, styles[variant]].filter(Boolean).join(" ")}>
					<Breadcrumb pathname={pathname} />
					{children}
				</Flex>
			</div>
			<Footer />
		</>
	);
};
