const color = {
	bg: {
		white: { value: "#FFF" },
		light: { value: "#F0F0F0" },
		dark: { value: "#CCC" }
	},
	secondary: {
		base: { value: "#fce3bd" },
		light: { value: "#fce8c9" }
	},
	primary: {
		base: { value: "#f0707d" },
		light: { value: "#f6a2b0" },
		lighter: { value: "#fac7cc" },
		dark: { value: "#bf404a" },
		darker: { value: "#7a2e33" }
	},
	tertiary: {
		base: { value: "#458a70" },
		light: { value: "#6ba18c" }
	},
	text: {
		base: { value: "#000" },
		light: { value: "#333" }
	}
};
const font = {
	family: {
		primary: { value: "Poppins, sans-serif" },
		secondary: { value: "Faunces, sans-serif" }
	},
	weight: { regular: { value: 400 }, bold: { value: 700 } },
	size: {
		11: { value: 1.1, type: "fontSize" },
		12: { value: 1.2, type: "fontSize" },
		14: { value: 1.4, type: "fontSize" },
		16: { value: 1.6, type: "fontSize" },
		18: { value: 1.8, type: "fontSize" },
		20: { value: 2.0, type: "fontSize" },
		24: { value: 2.4, type: "fontSize" },
		28: { value: 2.8, type: "fontSize" },
		32: { value: 3.2, type: "fontSize" },
		36: { value: 3.6, type: "fontSize" },
		40: { value: 4.0, type: "fontSize" },
		48: { value: 4.8, type: "fontSize" },
		56: { value: 5.6, type: "fontSize" },
		64: { value: 6.4, type: "fontSize" }
	},
	line_height: {
		small: { value: "110%", type: "lineHeight" },
		medium: { value: "120%", type: "lineHeight" },
		large: { value: "150%", type: "lineHeight" }
	}
};

export default { color, font };
