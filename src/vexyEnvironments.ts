// The registry of editing environments shown in the side panel. Pure data —
// no tldraw imports, no React — so it is the one piece of app logic that unit
// tests can exercise directly (see tests/vexyEnvironments.test.ts).

export type EnvironmentStatus = "ready" | "planned" | "research";

export type VexyEnvironment = {
	id: string;
	name: string;
	status: EnvironmentStatus;
	summary: string;
	capabilities: string[];
};

export const vexyEnvironments: VexyEnvironment[] = [
	{
		id: "vector-studio",
		name: "Vector Studio",
		status: "ready",
		summary:
			"The baseline tldraw canvas for sketching, diagramming, annotations, and imported vector work.",
		capabilities: [
			"Infinite canvas",
			"Shape tools",
			"Connectors",
			"Asset drops",
		],
	},
	{
		id: "rich-text-lab",
		name: "Rich Text Lab",
		status: "planned",
		summary:
			"A reserved editing environment for Slate-backed rich text with variable fonts, color fonts, and OpenType features.",
		capabilities: [
			"Variable axes",
			"Color font palettes",
			"OpenType features",
			"Block-level layout",
		],
	},
	{
		id: "pixel-room",
		name: "Pixel Room",
		status: "planned",
		summary:
			"A non-destructive raster workspace for image edits, paint layers, masks, and explicit flatten/export operations.",
		capabilities: [
			"Layer stack",
			"Mask graph",
			"Preview rendering",
			"Explicit export",
		],
	},
	{
		id: "collaboration-layer",
		name: "Collaboration Layer",
		status: "research",
		summary:
			"A provider-neutral collaboration layer that can use compatible sync backends without copying AGPL server code.",
		capabilities: [
			"Presence",
			"Provider adapters",
			"Conflict policy",
			"Local-first snapshots",
		],
	},
];
