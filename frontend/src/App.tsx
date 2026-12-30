import { ThemeProvider } from "@emotion/react";
import { CssBaseline, createTheme } from "@mui/material";
import { indigo } from "@mui/material/colors";
import { Route, Routes } from "react-router";
import { AuthPage } from "./components/AuthPage/AuthPage";
import "@fontsource-variable/manrope";
import { CartPage } from "./components/CartPage/CartPage";
import { HomePage } from "./components/HomePage/HomePage";
import { MyAccountPage } from "./components/MyAccountPage/MyAccountPage";
import { NavBar } from "./components/NavBar/NavBar";
import { VendorPage } from "./components/VendorPage/VendorPage";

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
				<NavBar />
				<Routes>
					<Route path="/auth" element={<AuthPage />} />
					<Route path="/" element={<HomePage />} />
					<Route path="/cart" element={<CartPage />} />
					<Route path="/account" element={<MyAccountPage />} />
					<Route path="/vendor" element={<VendorPage />} />
				</Routes>
			</ThemeProvider>
		</div>
	);
};

export default App;
