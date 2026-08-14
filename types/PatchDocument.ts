export type PatchDocument = {
	op: "replace" | "add" | "remove" | "move" | "copy" | "test";
	path: string;
	value?: any | undefined;
};
