import json from "./package.json" with { type: "json" };

const nextConfig = {
	output: "export",
	env: {
		VERSION: json.version
	}
};

export default nextConfig;
