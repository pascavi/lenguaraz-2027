import styles from "./RichText.module.css";

type Props = {
	children?: React.ReactNode;
};

export const RichText = ({ children }: Props) => {
	return <div className={styles.content}>{children}</div>;
};
