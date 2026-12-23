import { ThemeProvider } from "@emotion/react";
import { CssBaseline, createTheme } from "@mui/material";
import { indigo } from "@mui/material/colors";
import { Route, Routes } from "react-router";
import { AuthPage } from "./components/AuthPage/AuthPage";
import "@fontsource-variable/manrope";
import { HomePage } from "./components/HomePage/HomePage";
import { ProductsPage } from "./components/ProductsPage/ProductsPage";

const theme = createTheme({
	palette: {
		primary: {
			main: indigo[500],
		},
	},
	typography: {
		fontFamily: '"Manrope Variable", sans-serif',
	},
});

const App = () => {
	return (
		<div>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<Routes>
					<Route path="/auth" element={<AuthPage />} />
					<Route path="/product" element={<ProductsPage />} />
					<Route path="/" element={<HomePage />} />
				</Routes>
			</ThemeProvider>
		</div>
	);
};

export default App;
