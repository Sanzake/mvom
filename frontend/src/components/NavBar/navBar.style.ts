import type { SxProps, Theme } from "@mui/material";

export const navBarButton: SxProps<Theme> = {
	color: "white",
	textDecoration: "none",
};

export const authButton: SxProps<Theme> = {
	color: "primary.main",
	border: "solid 0.5px",
	backgroundColor: "white"
};

export const buttonContainer: SxProps<Theme> = {
	marginLeft: "auto",
	display:"flex"
};
