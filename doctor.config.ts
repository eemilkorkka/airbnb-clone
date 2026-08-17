import { defineConfig } from "react-doctor/api";

export default defineConfig({
	ignore: {
		rules: ["react-doctor/no-danger"],
		files: ["components/ui/**"],
		overrides: [
			{
				files: ["components/ui/custom/**"],
				rules: [
					"react-doctor/no-danger" /* ...any other rules you're relying on ignore.files to suppress */,
				],
			},
		],
	},
	categories: {
		Maintainability: "warn",
	},
});
