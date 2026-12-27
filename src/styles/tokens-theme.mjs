const lg = {
	body_font: {
		family: { value: "{font.family.primary}" }
	},

	title_font: {
		family: { value: "{font.family.secondary}" }
	},

	text: {
		xlarge: {
			size: { value: { min: "{font.size.18}", max: "{font.size.24}" }, type: "fontSize" },
			line_height: { value: "{font.line_height.large}", type: "fontSize" }
		},
		large: {
			size: { value: "{font.size.20}", type: "fontSize" },
			line_height: { value: "{font.line_height.large}", type: "fontSize" }
		},
		regular: {
			size: { value: "{font.size.18}", type: "fontSize" },
			line_height: { value: "{font.line_height.large}", type: "fontSize" }
		},
		small: {
			size: { value: "{font.size.16}", type: "fontSize" },
			line_height: { value: "{font.line_height.large}", type: "fontSize" }
		},
		xsmall: {
			size: { value: "{font.size.14}", type: "fontSize" },
			line_height: { value: "{font.line_height.small}", type: "fontSize" }
		},
		tiny: {
			size: { value: "{font.size.12}", type: "fontSize" },
			line_height: { value: "{font.line_height.small}", type: "fontSize" }
		}
	},

	heading: {
		hero_title: {
			size: { value: { min: "{font.size.32}", max: "{font.size.56}" } },
			line_height: { value: "{font.line_height.small}" },
			weight: { value: "{font.weight.bold}" }
		},
		page_title: {
			size: { value: { min: "{font.size.32}", max: "{font.size.48}" } },
			line_height: { value: "{font.line_height.medium}" },
			weight: { value: "{font.weight.bold}" }
		},
		xlarge: {
			size: { value: { min: "{font.size.28}", max: "{font.size.36}" } },
			line_height: { value: "{font.line_height.medium}" },
			weight: { value: "{font.weight.bold}" }
		},
		large: {
			size: { value: { min: "{font.size.24}", max: "{font.size.28}" } },
			line_height: { value: "{font.line_height.medium}" },
			weight: { value: "{font.weight.bold}" }
		},
		medium: {
			size: { value: { min: "{font.size.20}", max: "{font.size.24}" } },
			line_height: { value: "{font.line_height.medium}" },
			weight: { value: "{font.weight.bold}" }
		},
		small: {
			size: { value: "{font.size.20}" },
			line_height: { value: "{font.line_height.medium}" },
			weight: { value: "{font.weight.bold}" }
		},
		xsmall: {
			size: { value: "{font.size.16}" },
			line_height: { value: "{font.line_height.medium}" },
			weight: { value: "{font.weight.bold}" }
		}
	},
	surface: {
		vibrant: {
			background: { value: "{color.red.light}" },
			foreground: { value: "{color.red.dark}" }
		},
		warm: {
			background: { value: "{color.orange.light}" },
			foreground: { value: "{color.black.base}" }
		},
		cold: {
			background: { value: "{color.green.light}" },
			foreground: { value: "{color.black.base}" }
		},
		neutral: {
			background: { value: "{color.white.base}" },
			foreground: { value: "{color.black.base}" }
		}
	},
	stress: {
		primary: {
			value: "{color.red.base}"
		},
		secondary: {
			value: "{color.green.base}"
		},
		tertiary: {
			value: "{color.orange.dark}"
		},
		white: {
			value: "{color.white.base}"
		}
	},
	links: {
		link: {
			value: "{color.red.base}"
		},
		active: {
			value: "{color.red.light}"
		}
	}
};

export default {
	lg
};
