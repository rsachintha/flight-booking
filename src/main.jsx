import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/main.scss";
import LenisProvider from "./providers/LenisProvider.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<LenisProvider>
			<App />
		</LenisProvider>
	</StrictMode>,
);
