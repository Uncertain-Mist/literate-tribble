import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: "class",

	content: [
		"./app/**/*.{js,jsx,ts,tsx}",
	],

	presets: [require("nativewind/preset")],

	theme: {
		extend: {},
	},

	plugins: [],
};

export default config;