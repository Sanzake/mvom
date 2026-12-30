import type { Theme } from "@emotion/react";
import type { SxProps } from "@mui/material";

const cardHolder: SxProps<Theme> = {
	display: "flex",
	gap: "30px",
	flexWrap: "wrap",
	justifyContent: "center",
};

const card: SxProps<Theme> = {
	minWidth: "20%",
	padding: "20px",
	boxShadow: 10,
};

export default { cardHolder, card };
