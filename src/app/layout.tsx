import "@/styles/globals.css";
import { GlobalContext } from "@/context";

type Props = {
	children: React.ReactNode;
};

const website = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	"name": "Festival Lenguaraz",
	"url": "https://lenguarazfest.com/",
	"description": "Festival de literatura en Murcia que celebra la riqueza de las lenguas y la literatura de más allá de nuestras fronteras.",
	"image": "https://lenguarazfest.com/meta/meta.jpg",
	"inLanguage": "es",
	"about": {
		"@type": "Festival",
		"name": "Festival Lenguaraz 2027",
		"startDate": "2027-01-29",
		"endDate": "2027-02-07",
		"location": {
			"@type": "Place",
			"name": "Museo de Bellas Artes de Murcia",
			"address": { "@type": "PostalAddress", "addressLocality": "Murcia", "addressCountry": "ES" }
		}
	}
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
				{/* <meta name="robots" content="noindex, nofollow" /> */}
				<meta name="distribution" content={`v${process.env.VERSION}`} />
				<link rel="canonical" href="https://lenguarazfest.com" />
				<link rel="preload" href={`/fonts/poppins.woff2`} {...linkProps} />
				<link rel="preload" href={`/fonts/poppins-semibold.woff2`} {...linkProps} />
				<link rel="preload" href={`/fonts/fraunces.woff2`} {...linkProps} />
				{/* <link rel="preload" href={`/fonts/blatant.woff2`} {...linkProps} /> */}

				<link rel="icon" href="/meta/favicon.ico" sizes="32x32" />
				<link rel="icon" href="/icon.svg" type="image/svg+xml" />
				<link rel="apple-touch-icon" href="/meta/favicon.png" />
				<meta property="og:site_name" content={website.name} />
				<meta property="og:image" content={website.image} />
				<script type="application/ld+json">{JSON.stringify(website).replace(/</g, "\\u003c")}</script>
				<meta name="theme-color" content="#fcedd6" />
			</head>
			<body>
				<GlobalContext env={env}>{children}</GlobalContext>
			</body>
		</html>
	);
}
