import "@/styles/globals.css";
import { GlobalContext } from "@/context";

type Props = {
	children: React.ReactNode;
};

export default async function RootLayout({ children }: Props) {
	const env = {
		VERSION: process.env.VERSION
	};
	const lang = "en";
	const linkProps = {
		as: "font",
		type: "font/woff2",
		crossOrigin: "anonymous" as any
	};

	return (
		<html lang={lang}>
			<head>
				<meta name="robots" content="noindex, nofollow" />
				<meta name="distribution" content={`v${process.env.VERSION}`} />
				<link rel="preload" href={`/fonts/poppins.woff2`} {...linkProps} />
				<link rel="preload" href={`/fonts/poppins-semibold.woff2`} {...linkProps} />
				<link rel="preload" href={`/fonts/fraunces.woff2`} {...linkProps} />
				{/* <link rel="preload" href={`/fonts/blatant.woff2`} {...linkProps} /> */}

				<link rel="icon" href="/meta/favicon.ico" sizes="32x32" />
				<link rel="apple-touch-icon" href="/meta/apple-touch-icon.png" />
				<meta property="og:site_name" content="Festival Lenguaraz" />
				<meta property="og:image" content="https://lenguarazfest.com/meta/meta.jpg" />
				<meta name="theme-color" content="#fcedd6" />
			</head>
			<body>
				<GlobalContext env={env}>{children}</GlobalContext>
			</body>
		</html>
	);
}
