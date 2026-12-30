import type { SxProps, Theme } from "@mui/material";

const navBarContainer: SxProps<Theme> = {
	display: "grid",
	gridTemplateColumns: "1fr auto 1fr",
	alignItems: "center",
	width: "100%",
};

const navBarButton: SxProps<Theme> = {
	color: "white",
	textDecoration: "none",
};

const authButton: SxProps<Theme> = {
	color: "primary.main",
	border: "solid 0.5px",
	backgroundColor: "white",
};

const buttonContainer: SxProps<Theme> = {
	gridColumn: 2,
	display: "flex",
};

const authButtonsContainer: SxProps<Theme> = {
	gridColumn: 3,
	display: "flex",
	justifySelf: "end",
};

export default {
	navBarContainer,
	authButtonsContainer,
	navBarButton,
	authButton,
	buttonContainer,
};
