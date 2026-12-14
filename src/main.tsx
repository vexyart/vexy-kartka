import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Vexy Kartka could not find the root element.");
}

createRoot(rootElement).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
