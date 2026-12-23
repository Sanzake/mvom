import type { SxProps, Theme } from "@mui/material";
import type { CSSProperties } from "react";

export const searchBar: CSSProperties = {
	height: "50px",
	display: "flex",
	width: "100%",
	justifyContent: "center",
	gap: "10px",
	alignItems: "center",
    marginTop: "30px"
};

export const searchField: SxProps<Theme> = {
	"& .MuiOutlinedInput-root": {
		backgroundColor: "white",
		borderRadius: "10px",
	},
	width: "40%",
};
